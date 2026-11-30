package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Define una clase {@code Mascota} con {@code nombre} (String), {@code edad}
 * (int) y {@code vacunada} (boolean). Crea dos mascotas, una vacunada y otra no, y
 * muestra todos sus datos.
 *
 * SOLUCIÓN: Una clase puede mezclar atributos de distintos tipos. Cada objeto guarda su
 * propio booleano, así que una mascota puede salir vacunada y la otra no.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_ClaseMascota_Resuelto {

    static class Mascota {
        String nombre;
        int edad;
        boolean vacunada;
    }

    public static void main(String[] args) {
        Mascota mascota1 = new Mascota();
        Mascota mascota2 = new Mascota();

        mascota1.nombre = "Luna";
        mascota1.edad = 3;
        mascota1.vacunada = true;

        mascota2.nombre = "Toby";
        mascota2.edad = 1;
        mascota2.vacunada = false;

        System.out.println(mascota1.nombre + ", " + mascota1.edad + " años, vacunada: " + mascota1.vacunada);
        System.out.println(mascota2.nombre + ", " + mascota2.edad + " años, vacunada: " + mascota2.vacunada);
    }
}
