package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Comprueba con contains si hay un Coche igual al primero del stock.
 *
 * SOLUCIÓN: contains usa equals del objeto Coche implicito por referencia.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E38_CochesBuscarMarca_Resuelto {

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
                    Coche referencia;
                    referencia = stock.get(0);
                    System.out.println(stock.contains(referencia));
        }
}
