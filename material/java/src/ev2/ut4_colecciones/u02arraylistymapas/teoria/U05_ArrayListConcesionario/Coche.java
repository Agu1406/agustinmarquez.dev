package ev2.ut4_colecciones.u02arraylistymapas.teoria.U05_ArrayListConcesionario;

/**
 * Coche del stock: marca, modelo y precio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Coche {

	private final String marca;
	private final String modelo;
	private final double precio;

	public Coche(String marca, String modelo, double precio) {
		this.marca = marca;
		this.modelo = modelo;
		this.precio = precio;
	}

	public String getMarca() {
		return marca;
	}

	public String getModelo() {
		return modelo;
	}

	public double getPrecio() {
		return precio;
	}

	@Override
	public String toString() {
		return marca + " " + modelo + " (" + precio + " EUR)";
	}
}
