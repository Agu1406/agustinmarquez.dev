package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Metodo vender(stock, indice) hace remove en esa posicion si es valida.
 *
 * SOLUCIÓN: Comprobar indice antes de remove.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E45_ConcesionarioVender_Resuelto {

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

        static void vender(ArrayList<Coche> stock, int indice) {
            if (indice >= 0 && indice < stock.size()) {
                stock.remove(indice);
                System.out.println("Vendido indice " + indice);
            } else {
                System.out.println("Indice invalido");
            }
        }

    public static void main(String[] args) {
            ArrayList<Coche> stock = new ArrayList<>();
                    stock.add(new Coche("Seat", 10000));
                    stock.add(new Coche("BMW", 35000));
                    vender(stock, 0);
                    System.out.println("Quedan: " + stock.size());
        }
}
