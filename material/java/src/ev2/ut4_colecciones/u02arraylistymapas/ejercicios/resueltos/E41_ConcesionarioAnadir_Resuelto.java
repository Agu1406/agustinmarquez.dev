package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Metodo anadirCoche(ArrayList,Coche) que hace add. main anade dos coches.
 *
 * SOLUCIÓN: Encapsular add en un metodo estatico.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E41_ConcesionarioAnadir_Resuelto {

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

        static void anadirCoche(ArrayList<Coche> stock, Coche coche) {
            stock.add(coche);
        }

    public static void main(String[] args) {
            ArrayList<Coche> stock = new ArrayList<>();
                    anadirCoche(stock, new Coche("Seat", 10000));
                    anadirCoche(stock, new Coche("BMW", 35000));
                    System.out.println(stock.size());
        }
}
