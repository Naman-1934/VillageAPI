def success_response(data, count=0):
    return {
        "success": True,
        "count": count,
        "data": data,
        "meta": {
            "requestId": "req_123",
            "responseTime": 45,
            "rateLimit": {
                "remaining": 100,
                "limit": 5000,
                "reset": "2026-01-01T00:00:00Z"
            }
        }
    }