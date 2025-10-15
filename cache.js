import http from 'k6/http';
import { check } from 'k6';
import { Rate } from 'k6/metrics';

// Custom metric untuk tracking error rate
export let errorRate = new Rate('errors');

// Konfigurasi test scenario
export let options = {
    stages: [
        { duration: '10s', target: 50 },   // Ramp up to 50 VUs in 10s
        { duration: '50s', target: 100 },  // Stay at 100 VUs for 50s
        { duration: '10s', target: 0 },    // Ramp down to 0 VUs in 10s
    ],
    thresholds: {
        // 95% of requests must complete within 200ms
        'http_req_duration': ['p(95)<200'],
        // Error rate should be less than 1%
        'errors': ['rate<0.01'],
        // HTTP request failure rate should be less than 1%
        'http_req_failed': ['rate<0.01'],
    },
};

// Base URL configuration
const BASE_URL = 'http://localhost:3000';

export default function() {
    // Make GET request to categories API
    let response = http.get(`${BASE_URL}/api/categories`, {
        headers: {
            'Content-Type': 'application/json',
        },
    });

    // Perform checks on the response
    let checkResult = check(response, {
        'status is 200': (r) => r.status === 200,
        'response time < 200ms': (r) => r.timings.duration < 200,
        'response has body': (r) => r.body.length > 0,
        'content type is JSON': (r) => r.headers['Content-Type'] && r.headers['Content-Type'].includes('application/json'),
    });

    // Track error rate
    errorRate.add(!checkResult);

    // Optional: Add small sleep to simulate real user behavior
    // sleep(1);
}

// Setup function (runs once before test)
export function setup() {
    console.log('Starting performance test for Categories API');
    console.log('Target: GET http://localhost:3000/api/categories');
    console.log('Scenario: 10s->50VU, 50s->100VU, 10s->0VU');
    console.log('Threshold: p95 <= 200ms');
}

// Teardown function (runs once after test)
export function teardown(data) {
    console.log('Performance test completed');
}