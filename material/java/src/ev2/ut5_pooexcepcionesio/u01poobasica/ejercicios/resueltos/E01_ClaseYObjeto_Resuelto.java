package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Define una clase {@code Coche} con los atributos {@code marca} (String) y
 * {@code velocidad} (int). En {@code main} crea un objeto con {@code new}, asígnale marca
 * y velocidad con el operador punto y muestra los datos por consola.
 *
 * SOLUCIÓN: La clase es la plantilla y {@code new Coche()} crea el objeto. Los atributos
 * se escriben y se leen con el operador punto. Con Toyota y 120 se muestran la marca y la
 * velocidad.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_ClaseYObjeto_Resuelto {

    static class Coche {
        String marca;
        int velocidad;
    }

    public static void main(String[] args) {
        Coche coche = new Coche();

        coche.marca = "Toyota";
        coche.velocidad = 120;

        System.out.println("Marca: " + coche.marca);
        System.out.println("Velocidad: " + coche.velocidad + " km/h");
    }
}
