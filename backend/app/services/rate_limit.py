import redis

r = redis.Redis()

def check_limit(key):
    count = r.incr(key)
    if count > 5000:
        return False
    return True