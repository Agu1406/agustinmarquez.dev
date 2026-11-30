package ev1.ut3_stringsyenvolventes.ejercicios.resueltos;

/**
 * OBJETIVO: Divide Java Python C++ JavaScript por espacios y Manzana,Platano,Naranja,Uva por
 * comas. Imprime cada parte.
 *
 * SOLUCIÓN: split devuelve un array de Strings. Se recorre con un for y el indice se llama
 * posicion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E16_Split_Resuelto {
    public static void main(String[] args) {
        String lenguajes = "Java Python C++ JavaScript";
        String frutas = "Manzana,Platano,Naranja,Uva";
        String[] partesLenguajes;
        String[] partesFrutas;
        int posicion;

        partesLenguajes = lenguajes.split(" ");
        partesFrutas = frutas.split(",");
        for (posicion = 0; posicion < partesLenguajes.length; posicion++) {
            System.out.println("Lenguaje " + posicion + ": " + partesLenguajes[posicion]);
        }
        for (posicion = 0; posicion < partesFrutas.length; posicion++) {
            System.out.println("Fruta " + posicion + ": " + partesFrutas[posicion]);
        }
    }
}
