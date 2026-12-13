package ev3.EX3.E02_ExamenRA3ev.E01_ClasificacionLiga;
/**
 * Equipo comparable.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Equipo implements Comparable<Equipo> {
    private String nombre;
    private int ganados;
    private empatados;
    private perdidos;
    private favor;
    private contra;
    public Equipo(String nombre, int g, int e, int p, int f, int c) {
        this.nombre = nombre; ganados = g; empatados = e; perdidos = p; favor = f; contra = c;
    }
    public int puntos() { return ganados * 3 + empatados; }
    public int jugados() { return ganados + empatados + perdidos; }
    public int diferencia() { return favor - contra; }
    public String getNombre() { return nombre; }
    public int compareTo(Equipo otro) {
        if (puntos() != otro.puntos()) return otro.puntos() - puntos();
        if (diferencia() != otro.diferencia()) return otro.diferencia() - diferencia();
        return nombre.compareTo(otro.nombre);
    }
}
