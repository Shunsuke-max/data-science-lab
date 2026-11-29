import unittest
from implementations.linear_regression import mse, gradient, least_squares, gradient_step
DATA = [(1,2),(2,4),(3,3),(4,6),(5,7)]
class TestRegression(unittest.TestCase):
    def test_solution(self):
        a,b = least_squares(DATA)
        self.assertAlmostEqual(a,1.2)
        self.assertAlmostEqual(b,.8)
        self.assertAlmostEqual(mse(DATA,a,b),.56)
        for g in gradient(DATA,a,b): self.assertAlmostEqual(g,0)
    def test_gradient_finite_difference(self):
        a,b,h=.7,1,1e-5
        ga,gb=gradient(DATA,a,b)
        self.assertAlmostEqual(ga,(mse(DATA,a+h,b)-mse(DATA,a-h,b))/(2*h),places=7)
        self.assertAlmostEqual(gb,(mse(DATA,a,b+h)-mse(DATA,a,b-h))/(2*h),places=7)
    def test_descent(self):
        a,b=.7,1
        for _ in range(2000): a,b=gradient_step(DATA,a,b,.025)
        self.assertAlmostEqual(a,1.2,places=5)
        self.assertAlmostEqual(b,.8,places=5)
    def test_constant_x(self):
        with self.assertRaises(ValueError): least_squares([(1,2),(1,3)])
    def test_empty(self):
        with self.assertRaises(ValueError): mse([],0,0)
