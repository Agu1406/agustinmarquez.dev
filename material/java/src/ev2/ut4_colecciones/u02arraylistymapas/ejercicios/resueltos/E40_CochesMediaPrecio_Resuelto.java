package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Calcula el precio medio del stock de coches.
 *
 * SOLUCIÓN: Suma precios y divide entre size.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E40_CochesMediaPrecio_Resuelto {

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
                    stock.add(new Coche("Seat", 12000));
                    stock.add(new Coche("Toyota", 22000));
                    stock.add(new Coche("Renault", 11000));
                    double suma;
                    double media;
                    suma = 0;
                    for (Coche coche : stock) {
                        suma += coche.getPrecio();
                    }
                    media = suma / stock.size();
                    System.out.println("Media: " + media);
        }
}
