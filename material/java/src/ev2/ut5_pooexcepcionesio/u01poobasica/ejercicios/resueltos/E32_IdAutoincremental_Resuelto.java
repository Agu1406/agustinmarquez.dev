package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Cliente} con un atributo
 * {@code static int siguienteId = 1} y un {@code id} de instancia. El constructor asigna
 * el siguiente identificador y lo incrementa. Crea tres clientes y muestra sus ids.
 *
 * SOLUCIÓN: El estático guarda el próximo id libre y cada objeto toma el suyo con
 * {@code id = siguienteId++}. Los clientes salen con 1, 2 y 3.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E32_IdAutoincremental_Resuelto {

    static class Cliente {
        static int siguienteId = 1;
        int id;

        Cliente() {
            this.id = siguienteId++;
        }
    }

    public static void main(String[] args) {
        Cliente cliente1 = new Cliente();
        Cliente cliente2 = new Cliente();
        Cliente cliente3 = new Cliente();

        System.out.println("Cliente 1: id " + cliente1.id);
        System.out.println("Cliente 2: id " + cliente2.id);
        System.out.println("Cliente 3: id " + cliente3.id);
    }
}
