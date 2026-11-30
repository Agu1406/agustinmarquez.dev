package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Recorre stock de coches y muestra el precio mas alto.
 *
 * SOLUCIÓN: Comparar getPrecio() de cada elemento.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E34_CochesPrecioMaximo_Resuelto {

    static class Coche {
            private final String marca;
            private final double precio;

            Coche(String marca, double precio) {
                this.marca = marca;
                this.precio = precio;
            }

            String getMarca() {
                return marca;
            }

            double getPrecio() {
                return precio;
            }

            @Override
            public String toString() {
                return marca + " - " + precio + " EUR";
            }
        }

    public static void main(String[] args) {
            ArrayList<Coche> stock = new ArrayList<>();
                    int posicion;
                    double maximo;
                    stock.add(new Coche("Seat", 12000));
                    stock.add(new Coche("Toyota", 22000));
                    stock.add(new Coche("Renault", 11000));
                    maximo = stock.get(0).getPrecio();
                    for (posicion = 1; posicion < stock.size(); posicion++) {
                        if (stock.get(posicion).getPrecio() > maximo) {
                            maximo = stock.get(posicion).getPrecio();
                        }
                    }
                    System.out.println("Precio maximo: " + maximo);
        }
}
