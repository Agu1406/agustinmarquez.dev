package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Metodo existePrecioMenorQue(stock, limite) devuelve boolean.
 *
 * SOLUCIÓN: Devuelve true si algun getPrecio es menor que limite.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E47_ConcesionarioBuscarPrecio_Resuelto {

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

        static boolean existePrecioMenorQue(ArrayList<Coche> stock, double limite) {
            for (Coche coche : stock) {
                if (coche.getPrecio() < limite) {
                    return true;
                }
            }
            return false;
        }

    public static void main(String[] args) {
            ArrayList<Coche> stock = new ArrayList<>();
                    stock.add(new Coche("Seat", 10000));
                    stock.add(new Coche("BMW", 35000));
                    System.out.println(existePrecioMenorQue(stock, 15000));
        }
}
