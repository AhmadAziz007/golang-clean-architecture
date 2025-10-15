package usecase

import (
	"context"
	"encoding/json"
	"github.com/gofiber/fiber/v2"
	"github.com/redis/go-redis/v9"
	"golang-clean-architecture/internal/model"
	"golang-clean-architecture/internal/model/converter"
	"golang-clean-architecture/internal/repository"
	"time"

	"github.com/go-playground/validator/v10"
	"github.com/sirupsen/logrus"
	"gorm.io/gorm"
)

type CategoryUseCase struct {
	DB                 *gorm.DB
	Log                *logrus.Logger
	Validate           *validator.Validate
	CategoryRepository *repository.CategoryRepository
	Redis              *redis.Client
}

func NewCategoryUseCase(db *gorm.DB, logger *logrus.Logger, validate *validator.Validate,
	CategoryRepository *repository.CategoryRepository, redis *redis.Client) *CategoryUseCase {
	return &CategoryUseCase{
		DB:                 db,
		Log:                logger,
		Validate:           validate,
		CategoryRepository: CategoryRepository,
		Redis:              redis,
	}
}

func (c *CategoryUseCase) List(ctx context.Context) (string, error) {

	var responses []model.CategoryResponse
	//check categories to redis
	value, err := c.Redis.Get(ctx, "categories").Result()
	if err == nil {
		return value, nil
	}

	tx := c.DB.WithContext(ctx).Begin()
	defer tx.Rollback()

	// load parent categories
	parent, err := c.CategoryRepository.FindAllParents(tx)
	if err != nil {
		c.Log.WithError(err).Error("failed to load parent category")
		return "", fiber.ErrInternalServerError
	}

	//iterate each parent
	for _, parent := range parent {
		response := converter.CategoryToResponse(&parent)

		var childrenResponses []model.CategoryResponse
		for _, child := range parent.Children {
			responseChild := converter.CategoryToResponse(&child)
			childrenResponses = append(childrenResponses, responseChild)
		}
		response.Children = childrenResponses

		responses = append(responses, response)
	}

	// save to redis
	jsonValue, err := json.Marshal(fiber.Map{
		"data": responses,
	})
	if err != nil {
		c.Log.WithError(err).Error("failed to marshal json")
		return "", fiber.ErrInternalServerError
	}

	err = c.Redis.Set(ctx, "categories", jsonValue, time.Hour*1).Err()
	if err != nil {
		c.Log.WithError(err).Error("failed to save redis")
		return "nil", fiber.ErrInternalServerError
	}
	return string(jsonValue), nil
}

func (c *CategoryUseCase) List1(ctx context.Context) ([]model.CategoryResponse, error) {
	tx := c.DB.WithContext(ctx).Begin()
	defer tx.Rollback()

	parents, err := c.CategoryRepository.FindAllParents(tx)
	if err != nil {
		c.Log.WithError(err).Error("failed to load parent category")
		return nil, fiber.ErrInternalServerError
	}

	var responses []model.CategoryResponse
	// iterate each parent
	for _, parent := range parents {
		response := converter.CategoryToResponse(&parent)

		var childrenResponses []model.CategoryResponse
		for _, child := range parent.Children {
			responseChild := converter.CategoryToResponse(&child)
			childrenResponses = append(childrenResponses, responseChild)
		}
		response.Children = childrenResponses

		responses = append(responses, response)
	}
	return responses, nil
}
