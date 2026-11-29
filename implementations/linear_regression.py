"""Reference implementation for simple least squares and gradient descent."""
from math import isfinite

def validate(data):
    data = tuple((float(x), float(y)) for x, y in data)
    if not data or not all(isfinite(x) and isfinite(y) for x, y in data):
        raise ValueError('Expected nonempty finite data')
    return data

def mse(data, a, b):
    data = validate(data)
    return sum((a*x+b-y)**2 for x,y in data)/len(data)

def gradient(data, a, b):
    data = validate(data)
    n = len(data)
    return (2*sum(x*(a*x+b-y) for x,y in data)/n,
            2*sum(a*x+b-y for x,y in data)/n)

def least_squares(data):
    data = validate(data)
    n = len(data)
    mx, my = sum(x for x,y in data)/n, sum(y for x,y in data)/n
    denom = sum((x-mx)**2 for x,y in data)
    if denom == 0:
        raise ValueError('Slope is not identifiable when x is constant')
    a = sum((x-mx)*(y-my) for x,y in data)/denom
    return a, my-a*mx

def gradient_step(data,a,b,eta):
    if not isfinite(eta) or eta <= 0:
        raise ValueError('Learning rate must be positive and finite')
    ga, gb = gradient(data,a,b)
    return a-eta*ga,b-eta*gb
