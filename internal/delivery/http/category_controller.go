package http

import (
	"golang-clean-architecture/internal/model"
	"golang-clean-architecture/internal/usecase"

	"github.com/gofiber/fiber/v2"
	"github.com/sirupsen/logrus"
)

type CategoryController struct {
	UseCase *usecase.CategoryUseCase
	Log     *logrus.Logger
}

func NewCategoryController(useCase *usecase.CategoryUseCase, log *logrus.Logger) *CategoryController {
	return &CategoryController{
		Log:     log,
		UseCase: useCase,
	}
}

func (c *CategoryController) List(ctx *fiber.Ctx) error {
	responses, err := c.UseCase.List(ctx.UserContext())
	if err != nil {
		c.Log.WithError(err).Error("failed to list Categories")
		return err
	}

	ctx.Set("Content-type", "application/json")
	return ctx.Send([]byte(responses))
}

func (c *CategoryController) List1(ctx *fiber.Ctx) error {
	responses, err := c.UseCase.List1(ctx.UserContext())
	if err != nil {
		c.Log.WithError(err).Error("failed to list Categories")
		return err
	}
	return ctx.JSON(model.WebResponse[[]model.CategoryResponse]{Data: responses})
}
