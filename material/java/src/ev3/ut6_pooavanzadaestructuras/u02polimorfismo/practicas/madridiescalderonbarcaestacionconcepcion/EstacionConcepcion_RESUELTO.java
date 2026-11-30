package ev3.ut6_pooavanzadaestructuras.u02polimorfismo.practicas.madridiescalderonbarcaestacionconcepcion;

import java.util.ArrayList;
import java.util.List;

/**
 * Estacion Concepcion (Linea 6, Metro de Madrid).
 *
 * <p>Enunciado en {@code madrid-iescalderonbarca-estacion-concepcion.pdf} (misma carpeta).</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 29/05/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
  *
 * * PLANTILLA DOCENTE: completar solucion docente.
 */
public class EstacionConcepcion_RESUELTO {

    private static final String NOMBRE = "Concepcion";
    private static final int LINEA = 6;

    private final List<Pasajero_RESUELTO> anden;
    private int totalEmbarcados;
    private int trenesAtendidos;

    public EstacionConcepcion_RESUELTO() {
        this.anden = new ArrayList<>();
        this.totalEmbarcados = 0;
        this.trenesAtendidos = 0;
    }

    public String getNombre() {
        return NOMBRE;
    }

    public int getLinea() {
        return LINEA;
    }

    public int getPasajerosEnAnden() {
        return anden.size();
    }

    public int getTotalEmbarcados() {
        return totalEmbarcados;
    }

    public int getTrenesAtendidos() {
        return trenesAtendidos;
    }

    public void registrarLlegadaPasajero(Pasajero_RESUELTO pasajero) {
        anden.add(pasajero);
    }

    /**
     * Embarca pasajeros del anden en el tren mientras haya plazas libres.
     *
     * @return numero de pasajeros que han subido
     */
    public int embarcarEnTren(Tren_RESUELTO tren) {
        int embarcados = 0;
        while (!anden.isEmpty() && tren.hayPlaza()) {
            anden.remove(0);
            tren.subirPasajero();
            embarcados++;
        }
        if (embarcados > 0 || tren.getOcupacion() > 0) {
            trenesAtendidos++;
        }
        totalEmbarcados += embarcados;
        return embarcados;
    }

    public void mostrarEstado() {
        System.out.println();
        System.out.println("=== Estacion " + NOMBRE + " (Linea " + LINEA + ") ===");
        System.out.println("Pasajeros en anden: " + anden.size());
        if (anden.isEmpty()) {
            System.out.println("  (anden vacio)");
        } else {
            for (int indice = 0; indice < anden.size(); i++) {
                System.out.println("  " + (i + 1) + ". " + anden.get(i));
            }
        }
        System.out.println("Trenes atendidos: " + trenesAtendidos);
        System.out.println("Total embarcados hoy: " + totalEmbarcados);
    }
}
