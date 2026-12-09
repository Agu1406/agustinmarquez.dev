package ev2.ut5_pooexcepcionesio.u01poobasica.teoria.U13_RepasoMoto;

/**
 * Ejemplo del modelo Moto.
 * @author Agustin. A. Marquez. Pina
 * @since 02/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {
    public static void main(String[] args) {
        Moto moto001 = new Moto("ABC123", "Kawazaki", "Daniel", 180);
        Moto moto002 = new Moto("DF5432", "Yamaha", "Agustin", 120);

        System.out.println(moto001);
        System.out.println(moto002);

        moto001.hacerRuido();
        moto002.hacerRuido();
    }
}
