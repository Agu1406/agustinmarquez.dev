package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Cuenta los caracteres de Programacion en Java con espacios y sin espacios, de tres
 * formas.
 *
 * SOLUCIÓN: Forma 1: length y replace para quitar espacios. Forma 2: un for cuenta los espacios
 * y se resta del total. Forma 3: un for cuenta directamente los caracteres que no son espacios.
 * Las tres coinciden.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E17_ContarCaracteres_Resuelto {
    public static void main(String[] args) {
        String texto = "Programacion en Java";
        int caracteresConEspacios;
        int caracteresSinEspacios;
        int cantidadEspacios = 0;
        int contador = 0;
        int posicion;

        caracteresConEspacios = texto.length();
        caracteresSinEspacios = texto.replace(" ", "").length();
        System.out.println("Con espacios: " + caracteresConEspacios);
        System.out.println("Sin espacios (forma 1): " + caracteresSinEspacios);
        for (posicion = 0; posicion < texto.length(); posicion++) {
            if (texto.charAt(posicion) == ' ') {
                cantidadEspacios++;
            }
        }
        System.out.println("Sin espacios (forma 2): " + (texto.length() - cantidadEspacios));
        for (posicion = 0; posicion < texto.length(); posicion++) {
            if (texto.charAt(posicion) != ' ') {
                contador++;
            }
        }
        System.out.println("Sin espacios (forma 3): " + contador);
    }
}
