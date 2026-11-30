package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Metodo contarMarca(stock, marca) devuelve int con coincidencias.
 *
 * SOLUCIÓN: Recorrer y comparar getMarca con equals.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E43_ConcesionarioContarMarca_Resuelto {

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

        static int contarMarca(ArrayList<Coche> stock, String marca) {
            int contador;
            contador = 0;
            for (Coche coche : stock) {
                if (marca.equals(coche.getMarca())) {
                    contador++;
                }
            }
            return contador;
        }

    public static void main(String[] args) {
            ArrayList<Coche> stock = new ArrayList<>();
                    stock.add(new Coche("Seat", 10000));
                    stock.add(new Coche("Seat", 12000));
                    stock.add(new Coche("BMW", 35000));
                    System.out.println("Seat: " + contarMarca(stock, "Seat"));
        }
}
