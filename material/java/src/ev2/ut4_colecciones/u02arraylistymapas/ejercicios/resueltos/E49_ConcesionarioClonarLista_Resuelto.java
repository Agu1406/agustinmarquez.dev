package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Crea copia del stock con new ArrayList<>(stock) y anade un coche solo a la copia.
 *
 * SOLUCIÓN: El constructor copia referencias; el original no cambia de tamano.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E49_ConcesionarioClonarLista_Resuelto {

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
                    ArrayList<Coche> copia;
                    stock.add(new Coche("Seat", 10000));
                    copia = new ArrayList<>(stock);
                    copia.add(new Coche("BMW", 35000));
                    System.out.println("Original: " + stock.size());
                    System.out.println("Copia: " + copia.size());
        }
}
