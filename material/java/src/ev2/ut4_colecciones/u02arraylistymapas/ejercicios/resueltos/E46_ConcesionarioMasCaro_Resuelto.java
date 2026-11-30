package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Metodo opcionalCocheMasCaro devuelve el Coche con mayor precio o null si vacio.
 *
 * SOLUCIÓN: Recorrer comparando getPrecio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E46_ConcesionarioMasCaro_Resuelto {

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

        static Coche cocheMasCaro(ArrayList<Coche> stock) {
            int posicion;
            Coche mejor;
            if (stock.isEmpty()) {
                return null;
            }
            mejor = stock.get(0);
            for (posicion = 1; posicion < stock.size(); posicion++) {
                if (stock.get(posicion).getPrecio() > mejor.getPrecio()) {
                    mejor = stock.get(posicion);
                }
            }
            return mejor;
        }

    public static void main(String[] args) {
            ArrayList<Coche> stock = new ArrayList<>();
                    stock.add(new Coche("Seat", 10000));
                    stock.add(new Coche("BMW", 35000));
                    System.out.println(cocheMasCaro(stock));
        }
}
