package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea un objeto {@code Persona} llamado {@code original} y una segunda
 * variable {@code alias} que apunte al mismo objeto. Cambia la edad usando {@code alias}
 * y muestra la de {@code original}. Después crea {@code otra} con {@code new} y comprueba
 * que no cambia.
 *
 * SOLUCIÓN: Asignar {@code alias = original} copia la referencia, no el objeto, así que
 * ambas variables apuntan al mismo sitio y el cambio se ve en las dos. Un {@code new}
 * distinto crea un objeto aparte.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_ReferenciasDeObjetos_Resuelto {

    static class Persona {
        String nombre;
        int edad;
    }

    public static void main(String[] args) {
        Persona original = new Persona();
        Persona alias = original;
        Persona otra = new Persona();

        original.nombre = "Ana";
        original.edad = 20;

        otra.nombre = "Ana";
        otra.edad = 20;

        alias.edad = 30;

        System.out.println("original.edad = " + original.edad);
        System.out.println("alias.edad = " + alias.edad);
        System.out.println("otra.edad = " + otra.edad);
    }
}
