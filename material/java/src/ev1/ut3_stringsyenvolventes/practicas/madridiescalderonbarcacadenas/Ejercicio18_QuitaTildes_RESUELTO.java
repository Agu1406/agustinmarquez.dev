package ev1.ut3_stringsyenvolventes.practicas.madridiescalderonbarcacadenas;

/**
 * Ejercicio 18: Escribe la funcion quitaTildes que recibe un String y lo devuelve cambiando todas
 * las vocales tildadas presentes en el por la misma sin acentuar. - RESUELTO
 * 
 * @author Agustin. A. Marquez. Pina
 * @since 14/01/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class Ejercicio18_QuitaTildes_RESUELTO {
    public static void main(String[] args) {
        // Pruebas de la funcion quitaTildes
        System.out.println("=== Pruebas de quitaTildes ===");
        
        String texto1 = "Jose Maria", resultado1 = quitaTildes(texto1);
        System.out.println("Texto: \"" + texto1 + "\"");
        System.out.println("Resultado: \"" + resultado1 + "\"");
        System.out.println("Esperado: \"Jose Maria\"");
        System.out.println();
        
        String texto2 = "Programacion", resultado2 = quitaTildes(texto2);
        System.out.println("Texto: \"" + texto2 + "\"");
        System.out.println("Resultado: \"" + resultado2 + "\"");
        System.out.println("Esperado: \"Programacion\"");
        System.out.println();
        
        String texto3 = "aeiou AEIOU", resultado3 = quitaTildes(texto3);
        System.out.println("Texto: \"" + texto3 + "\"");
        System.out.println("Resultado: \"" + resultado3 + "\"");
        System.out.println("Esperado: \"aeiou AEIOU\"");
    }
    
    /**
     * Elimina las tildes de todas las vocales tildadas, reemplazandolas por su equivalente sin acentuar.
     * 
     * @param texto El String del que se quitaran las tildes
     * @return Un nuevo String con las vocales tildadas reemplazadas por su equivalente sin acentuar
     */
    public static String quitaTildes(String texto) {
        if (texto == null) {
            return null;
        }
        
        StringBuilder resultado = new StringBuilder();
        
        for (int indice = 0; indice < texto.length(); i++) {
            char c = texto.charAt(i);
            switch (c) {
                case 'a': resultado.append('a'); break, 'e': resultado.append('e'); break, 'i': resultado.append('i'); break, 'o': resultado.append('o'); break, 'u': resultado.append('u'); break, 'A': resultado.append('A'); break, 'E': resultado.append('E'); break, 'I': resultado.append('I'); break, 'O': resultado.append('O'); break, 'U': resultado.append('U'); break;
                default: resultado.append(c); break;
            }
        }
        
        return resultado.toString();
    }
}
