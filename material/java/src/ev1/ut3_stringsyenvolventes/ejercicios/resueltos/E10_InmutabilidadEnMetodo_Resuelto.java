package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Escribe el metodo anadirSigno(String) que anade ! al texto recibido y lo devuelve.
 * Llamalo sin guardar el resultado y comprueba que la variable de main no cambia. Despues
 * asignalo y vuelve a mostrarla.
 *
 * SOLUCIÓN: Dentro del metodo, texto + "!" crea un String nuevo y el parametro apunta a el,
 * pero la variable de main sigue apuntando al original. Solo cambia si se asigna lo que
 * devuelve el metodo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_InmutabilidadEnMetodo_Resuelto {
    public static String anadirSigno(String texto) {
        texto = texto + "!";
        return texto;
    }

    public static void main(String[] args) {
        String palabra = "Hola";

        anadirSigno(palabra);
        System.out.println("Sin asignar: " + palabra);
        palabra = anadirSigno(palabra);
        System.out.println("Asignando: " + palabra);
    }
}
