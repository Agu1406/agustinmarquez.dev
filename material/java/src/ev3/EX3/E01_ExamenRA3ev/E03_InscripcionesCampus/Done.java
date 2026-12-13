package ev3.EX3.E01_ExamenRA3ev.E03_InscripcionesCampus;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Scanner;
import java.util.Set;
import java.util.TreeMap;
/**
 * Campus — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    public static void main(String[] args) {
        Scanner teclado;
        Map<String, List<String>> actividades;
        String linea;
        teclado = new Scanner(System.in);
        actividades = new TreeMap<>();
        linea = teclado.nextLine(), accion, nombre, actividad;
        String[] partes;
        List<String> lista;

        while (!linea.equals("FIN")) {
            partes = linea.split(" ");
            accion = partes[0];
            nombre = partes[1];
            actividad = partes[2];
            if (accion.equals("ALTA")) {
                lista = actividades.get(actividad);
                if (lista == null) {
                    lista = new ArrayList<>();
                    actividades.put(actividad, lista);
                }
                if (lista.contains(nombre)) {
                    System.out.println("Repetido: " + nombre + " en " + actividad);
                } else {
                    lista.add(nombre);
                }
            } else if (accion.equals("BAJA")) {
                lista = actividades.get(actividad);
                if (lista == null || !lista.contains(nombre)) {
                    System.out.println("No inscrito: " + nombre + " en " + actividad);
                } else {
                    lista.remove(nombre);
                    if (lista.isEmpty()) {
                        actividades.remove(actividad);
                    }
                }
            }
            linea = teclado.nextLine();
        }

        if (actividades.isEmpty()) {
            System.out.println("Sin inscripciones");
            return;
        }

        Map<String, Integer> conteo = new TreeMap<>();
        for (Map.Entry<String, List<String>> entrada : actividades.entrySet()) {
            System.out.print(entrada.getKey() + " (" + entrada.getValue().size() + "): ");
            System.out.println(String.join(", ", entrada.getValue()));
            for (String persona : entrada.getValue()) {
                Integer prev = conteo.get(persona);
                conteo.put(persona, prev == null ? 1 : prev + 1);
            }
        }

        Set<String> personas = new HashSet<>();
        for (List<String> miembros : actividades.values()) {
            personas.addAll(miembros);
        }
        System.out.println("Participantes: " + personas.size());

        String masActiva = null;
        int maxActs = -1;
        for (Map.Entry<String, Integer> entrada : conteo.entrySet()) {
            if (entrada.getValue() > maxActs) {
                maxActs = entrada.getValue();
                masActiva = entrada.getKey();
            }
        }
        System.out.println("Más actividades: " + masActiva + " (" + maxActs + ")");
    }
}
