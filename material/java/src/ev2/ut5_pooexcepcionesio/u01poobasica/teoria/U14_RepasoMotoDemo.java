package ev2.ut5_pooexcepcionesio.u01poobasica.teoria;

/**
 * Programa del repaso {@link U13_RepasoMoto}. Crea dos motos, imprime su
 * {@code toString} y llama a {@link U13_RepasoMoto#hacerRuido()}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/09/2026
 * @see U13_RepasoMoto
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U14_RepasoMotoDemo {

    public static void main(String[] args) {
        U13_RepasoMoto moto001 = new U13_RepasoMoto("ABC123", "Kawazaki", "Daniel", 180);
        U13_RepasoMoto moto002 = new U13_RepasoMoto("DF5432", "Yamaha", "Agustin", 120);

        System.out.println(moto001);
        System.out.println(moto002);

        moto001.hacerRuido();
        moto002.hacerRuido();
    }
}
