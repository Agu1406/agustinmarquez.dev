#ifndef VECTOR2D_H
#define VECTOR2D_H

#include <iostream>

/**
 * Vector bidimensional genérico.
 */
template<std::floating_point T = float>
class Vector2D
{
	T coordX, coordY;

public:
	Vector2D(T coordX, T coordY) : coordX(coordX), coordY(coordY) { }
	Vector2D() : Vector2D(0, 0) { }

	// Coordenadas del vector
	T getX() const { return coordX; }

	// Operadores
	Vector2D operator+(const Vector2D& otro) const {
		return {coordX + otro.coordX, coordY + otro.coordY};
	}

	// TODO: completar

	// Operadores de entrada/salida
	friend std::ostream& operator<<(std::ostream& out, const Vector2D& valorV) {
		return out << '{' << valorV.coordX << ", " << valorV.coordY << '}';
	}
};

// TODO: definir alias Point2D<T>

#endif // VECTOR2D_H
