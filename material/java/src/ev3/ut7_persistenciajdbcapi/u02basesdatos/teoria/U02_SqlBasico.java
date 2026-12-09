package ev3.ut7_persistenciajdbcapi.u02basesdatos.teoria;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Teoria: SQL basico (UT7). Familias de sentencias y su equivalente en Java. Ejemplo en memoria.
 *
 * Objetivo: reconocer las sentencias que despues se enviaran con JDBC.
 *
 * DDL define la estructura: CREATE TABLE, ALTER TABLE, DROP TABLE. DML modifica los datos: INSERT,
 * UPDATE, DELETE. DQL consulta: SELECT con WHERE, ORDER BY, GROUP BY y JOIN.
 *
 * Un SELECT con WHERE equivale a recorrer la lista y quedarse con las filas que cumplen una
 * condicion. ORDER BY equivale a ordenar. COUNT(*) equivale a contar.
 *
 * Criterio del repositorio para borrar: la D de CRUD inactiva (UPDATE alumnos SET activo = 0) y
 * solo se suprime fisicamente si no hay base legal para conservar el dato.
 *
 * El demo imprime ejemplos de cada familia y simula SELECT nombre FROM alumnos WHERE id_curso = 1
 * ORDER BY nombre sobre una lista.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_SqlBasico {

    public static void main(String[] args) {
        String[] nombres;
        int[] cursos;
        List<String> resultado;
        int indice;

        System.out.println("DDL : CREATE TABLE alumnos (id INT PRIMARY KEY, nombre VARCHAR(50), id_curso INT)");
        System.out.println("DML : INSERT INTO alumnos (id, nombre, id_curso) VALUES (5, 'Eva', 1)");
        System.out.println("DML : UPDATE alumnos SET nombre = 'Eva Ruiz' WHERE id = 5");
        System.out.println("DML : UPDATE alumnos SET activo = 0 WHERE id = 5   (baja logica)");
        System.out.println("DQL : SELECT nombre FROM alumnos WHERE id_curso = 1 ORDER BY nombre");

        nombres = new String[] {"Marta", "Luis", "Ana", "Pablo"};
        cursos = new int[] {1, 2, 1, 3};
        resultado = new ArrayList<>();

        for (indice = 0; indice < nombres.length; indice++) {
            if (cursos[indice] == 1) {
                resultado.add(nombres[indice]);
            }
        }
        Collections.sort(resultado);

        System.out.println("\nResultado simulado: " + resultado);
        System.out.println("COUNT(*) simulado : " + resultado.size());
    }
}
