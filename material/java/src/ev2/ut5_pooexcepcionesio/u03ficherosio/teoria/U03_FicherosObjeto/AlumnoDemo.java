package ev2.ut5_pooexcepcionesio.u03ficherosio.teoria.U03_FicherosObjeto;

import java.io.Serializable;

/**
 * Clase serializable de ejemplo.
 * serialVersionUID identifica la version del objeto guardado en disco.
 * Los campos transient NO se guardan al serializar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class AlumnoDemo implements Serializable {

	private static final long serialVersionUID = 1L;

	private String nombre;
	private int edad;
	private String curso;
	private transient int intentosLogin;

	AlumnoDemo(String nombre, int edad, String curso) {
		this.nombre = nombre;
		this.edad = edad;
		this.curso = curso;
		this.intentosLogin = 0;
	}

	void setEdad(int edad) {
		this.edad = edad;
	}

	void setCurso(String curso) {
		this.curso = curso;
	}

	@Override
	public String toString() {
		return "AlumnoDemo{nombre='" + nombre + "', edad=" + edad
				+ ", curso='" + curso + "', intentosLogin=" + intentosLogin + " (transient)}";
	}
}
