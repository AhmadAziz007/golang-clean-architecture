import http from 'k6/http';
import { check, sleep } from 'k6';
import { Counter, Rate } from 'k6/metrics';

// Custom metrics
const errorCounter = new Counter('errors');
const successRate = new Rate('success_rate');

// Token list - dari file yang diberikan
const tokens = [
    'cfa3b9a6-bd62-4b47-b3df-81de444e79f8',
    '1b056169-5b1f-4206-a0c0-aa5614f51f91',
    'c8dd0901-ecf4-4a83-bccd-d3cb0589338e',
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'b2c3d4e5-f6g7-8901-bcde-f23456789012',
    'c3d4e5f6-g7h8-9012-cdef-345678901234',
    'd4e5f6g7-h8i9-0123-defa-456789012345',
    'e5f6g7h8-i9j0-1234-efab-567890123456',
    'f6g7h8i9-j0k1-2345-fabc-678901234567',
    'g7h8i9j0-k1l2-3456-abcd-789012345678',
    'h8i9j0k1-l2m3-4567-bcde-890123456789',
    'i9j0k1l2-m3n4-5678-cdef-901234567890',
    'j0k1l2m3-n4o5-6789-defa-012345678901',
    'k1l2m3n4-o5p6-7890-efab-123456789012',
    'l2m3n4o5-p6q7-8901-fabc-234567890123',
    'm3n4o5p6-q7r8-9012-abcd-345678901234',
    'n4o5p6q7-r8s9-0123-bcde-456789012345',
    'o5p6q7r8-s9t0-1234-cdef-567890123456',
    'p6q7r8s9-t0u1-2345-defa-678901234567',
    'q7r8s9t0-u1v2-3456-efab-789012345678',
    'r8s9t0u1-v2w3-4567-fabc-890123456789',
    's9t0u1v2-w3x4-5678-abcd-901234567890',
    't0u1v2w3-x4y5-6789-bcde-012345678901',
    'u1v2w3x4-y5z6-7890-cdef-123456789012',
    'v2w3x4y5-z6a7-8901-defa-234567890123',
    'w3x4y5z6-a7b8-9012-efab-345678901234',
    'x4y5z6a7-b8c9-0123-fabc-456789012345',
    'y5z6a7b8-c9d0-1234-abcd-567890123456',
    'z6a7b8c9-d0e1-2345-bcde-678901234567',
    'a7b8c9d0-e1f2-3456-cdef-789012345678',
    'b8c9d0e1-f2g3-4567-defa-890123456789',
    'c9d0e1f2-g3h4-5678-efab-901234567890',
    'd0e1f2g3-h4i5-6789-fabc-012345678901',
    'e1f2g3h4-i5j6-7890-abcd-123456789012',
    'f2g3h4i5-j6k7-8901-bcde-234567890123',
    'g3h4i5j6-k7l8-9012-cdef-345678901234',
    'h4i5j6k7-l8m9-0123-defa-456789012345',
    'i5j6k7l8-m9n0-1234-efab-567890123456',
    'j6k7l8m9-n0o1-2345-fabc-678901234567',
    'k7l8m9n0-o1p2-3456-abcd-789012345678',
    'l8m9n0o1-p2q3-4567-bcde-890123456789',
    'm9n0o1p2-q3r4-5678-cdef-901234567890',
    'n0o1p2q3-r4s5-6789-defa-012345678901',
    'o1p2q3r4-s5t6-7890-efab-123456789012',
    'p2q3r4s5-t6u7-8901-fabc-234567890123',
    'q3r4s5t6-u7v8-9012-abcd-345678901234',
    'r4s5t6u7-v8w9-0123-bcde-456789012345',
    's5t6u7v8-w9x0-1234-cdef-567890123456',
    't6u7v8w9-x0y1-2345-defa-678901234567',
    'u7v8w9x0-y1z2-3456-efab-789012345678',
    'v8w9x0y1-z2a3-4567-fabc-890123456789',
    'w9x0y1z2-a3b4-5678-abcd-901234567890',
    'x0y1z2a3-b4c5-6789-bcde-012345678901',
    'y1z2a3b4-c5d6-7890-cdef-123456789012',
    'z2a3b4c5-d6e7-8901-defa-234567890123',
    'a3b4c5d6-e7f8-9012-efab-345678901234',
    'b4c5d6e7-f8g9-0123-fabc-456789012345',
    'c5d6e7f8-g9h0-1234-abcd-567890123456',
    'd6e7f8g9-h0i1-2345-bcde-678901234567',
    'e7f8g9h0-i1j2-3456-cdef-789012345678',
    'f8g9h0i1-j2k3-4567-defa-890123456789',
    'g9h0i1j2-k3l4-5678-efab-901234567890',
    'h0i1j2k3-l4m5-6789-fabc-012345678901',
    'i1j2k3l4-m5n6-7890-abcd-123456789012',
    'j2k3l4m5-n6o7-8901-bcde-234567890123',
    'k3l4m5n6-o7p8-9012-cdef-345678901234',
    'l4m5n6o7-p8q9-0123-defa-456789012345',
    'm5n6o7p8-q9r0-1234-efab-567890123456',
    'n6o7p8q9-r0s1-2345-fabc-678901234567',
    'o7p8q9r0-s1t2-3456-abcd-789012345678',
    'p8q9r0s1-t2u3-4567-bcde-890123456789',
    'q9r0s1t2-u3v4-5678-cdef-901234567890',
    'r0s1t2u3-v4w5-6789-defa-012345678901',
    's1t2u3v4-w5x6-7890-efab-123456789012',
    't2u3v4w5-x6y7-8901-fabc-234567890123',
    'u3v4w5x6-y7z8-9012-abcd-345678901234',
    'v4w5x6y7-z8a9-0123-bcde-456789012345',
    'w5x6y7z8-a9b0-1234-cdef-567890123456',
    'x6y7z8a9-b0c1-2345-defa-678901234567',
    'y7z8a9b0-c1d2-3456-efab-789012345678',
    'z8a9b0c1-d2e3-4567-fabc-890123456789',
    'a9b0c1d2-e3f4-5678-abcd-901234567890',
    'b0c1d2e3-f4g5-6789-bcde-012345678901',
    'c1d2e3f4-g5h6-7890-cdef-123456789012',
    'd2e3f4g5-h6i7-8901-defa-234567890123',
    'e3f4g5h6-i7j8-9012-efab-345678901234',
    'f4g5h6i7-j8k9-0123-fabc-456789012345',
    'g5h6i7j8-k9l0-1234-abcd-567890123456',
    'h6i7j8k9-l0m1-2345-bcde-678901234567',
    'i7j8k9l0-m1n2-3456-cdef-789012345678',
    'j8k9l0m1-n2o3-4567-defa-890123456789',
    'k9l0m1n2-o3p4-5678-efab-901234567890',
    'l0m1n2o3-p4q5-6789-fabc-012345678901',
    'm1n2o3p4-q5r6-7890-abcd-123456789012',
    'n2o3p4q5-r6s7-8901-bcde-234567890123',
    'o3p4q5r6-s7t8-9012-cdef-345678901234',
    'p4q5r6s7-t8u9-0123-defa-456789012345',
    'q5r6s7t8-u9v0-1234-efab-567890123456',
    'r6s7t8u9-v0w1-2345-fabc-678901234567',
    's7t8u9v0-w1x2-3456-abcd-789012345678',
    't8u9v0w1-x2y3-4567-bcde-890123456789',
    'u9v0w1x2-y3z4-5678-cdef-901234567890',
    'v0w1x2y3-z4a5-6789-defa-012345678901',
    'w1x2y3z4-a5b6-7890-efab-123456789012',
    'x2y3z4a5-b6c7-8901-fabc-234567890123',
    'y3z4a5b6-c7d8-9012-abcd-345678901234',
    'z4a5b6c7-d8e9-0123-bcde-456789012345',
    'a5b6c7d8-e9f0-1234-cdef-567890123456',
    'b6c7d8e9-f0g1-2345-defa-678901234567'
];

// Konfigurasi test
export let options = {
    scenarios: {
        api_load_test: {
            executor: 'per-vu-iterations',
            vus: 99, // 99 virtual users
            iterations: 60, // setiap VU melakukan 60 request (1 menit test)
            maxDuration: '65s', // buffer waktu
        },
    },
    thresholds: {
        http_req_duration: ['p(95)<500'], // 95% request harus dibawah 500ms
        http_req_failed: ['rate<0.01'], // error rate dibawah 1%
        success_rate: ['rate>0.99'], // success rate diatas 99%
    },
};

export function setup() {
    console.log(`Starting performance test with ${tokens.length} tokens available`);
    console.log('Each VU will use a unique token and make 1 request per second');
    return { tokens: tokens };
}

export default function (data) {
    // Setiap VU menggunakan token unik berdasarkan VU ID (__VU - 1 karena __VU dimulai dari 1)
    const vuIndex = __VU - 1;
    const token = data.tokens[vuIndex % data.tokens.length];

    // Pastikan setiap VU menggunakan token yang berbeda
    if (vuIndex >= data.tokens.length) {
        console.warn(`VU ${__VU} menggunakan token berulang: ${token}`);
    }

    // Setup headers dengan token
    const headers = {
        'Authorization': token,
        'Content-Type': 'application/json',
    };

    // Lakukan request ke API
    const response = http.get('http://localhost:3000/api/users/_current', {
        headers: headers,
        timeout: '30s',
    });

    // Validasi response
    const success = check(response, {
        'status is 200': (r) => r.status === 200,
        'response time < 500ms': (r) => r.timings.duration < 500,
        'response body is not empty': (r) => r.body && r.body.length > 0,
        'no rate limit error': (r) => r.status !== 429,
    });

    // Update metrics
    if (success) {
        successRate.add(1);
    } else {
        successRate.add(0);
        errorCounter.add(1);

        // Log error details untuk debugging
        console.error(`VU ${__VU} - Request failed:`, {
            status: response.status,
            token: token.substring(0, 8) + '...',
            error: response.error || 'Unknown error',
            body: response.body ? response.body.substring(0, 100) : 'No body'
        });
    }

    // Sleep untuk maintain 1 request per second per VU
    // Dikurangi dengan durasi request untuk akurasi timing
    const requestDuration = response.timings.duration / 1000; // convert to seconds
    const sleepTime = Math.max(0, 1 - requestDuration);
    sleep(sleepTime);
}

export function teardown(data) {
    console.log('Performance test completed');
    console.log(`Used ${Math.min(99, data.tokens.length)} unique tokens`);
}