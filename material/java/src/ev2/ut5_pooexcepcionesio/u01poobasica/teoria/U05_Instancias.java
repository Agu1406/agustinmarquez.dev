package ev2.ut5_pooexcepcionesio.u01poobasica.teoria;

/**
 * Cada objeto guarda su propio estado. Si cambiamos un atributo en una instancia, las
 * demás instancias de la misma clase no se enteran. Lo que se comparte es la clase
 * (el código), no los valores.
 *
 * Si queremos ver un objeto en consola de forma legible, sobrescribimos
 * {@code toString} con {@code @Override}.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, de E01 a E10.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_Instancias {

    static class Contador {
        int valor;

        void incrementar() {
            valor++;
        }
    }

    static class Coche {
        private String marca;
        private String color;
        private int velocidadMax;

        Coche(String marca, String color, int velocidadMax) {
            this.marca = marca;
            this.color = color;
            this.velocidadMax = velocidadMax;
        }

        @Override
        public String toString() {
            return "Coche{" + marca + ", " + color + ", " + velocidadMax + " km/h}";
        }
    }

    public static void main(String[] args) {
        Contador contador1 = new Contador();
        Contador contador2 = new Contador();
        Coche coche1 = new Coche("Seat", "Rojo", 180);
        Coche coche2 = new Coche("Ford", "Azul", 200);

        contador1.incrementar();
        contador1.incrementar();
        contador2.incrementar();

        System.out.println("contador1 = " + contador1.valor + ", contador2 = " + contador2.valor);
        System.out.println(coche1);
        System.out.println(coche2);
    }
}
