package ev1.ut1_fundamentosjava.u02tiposvariablesconversion.ejercicios.resueltos;

/**
 * <p><b>OBJETIVO:</b> Con los textos "2026", "19.95", "true", "20" y "22" ya declarados,
 * conviertelos con {@code parseInt}, {@code parseDouble} y {@code parseBoolean}. Despues
 * suma los textos "20" y "22" ya convertidos a numero. Imprime el entero, el decimal, el
 * logico y la suma, uno por linea.</p>
 *
 * <br>
 *
 * <p><b>SOLUCIÓN:</b> Un {@code String} no se castea con {@code (int)}: hay que usar
 * {@code Integer.parseInt}, {@code Double.parseDouble} o {@code Boolean.parseBoolean}. Los
 * sumandos se convierten antes de sumar; si no, "20" + "22" daria el texto "2022"
 * y no el numero 42.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class E10_ParseTextos_Resuelto {
    public static void main(String[] args) {
        String textoAnio = "2026";
        String textoPrecio = "19.95";
        String textoActivo = "true";
        String textoPrimerSumando = "20";
        String textoSegundoSumando = "22";
        int anio;
        double precio;
        boolean activo;
        int sumaTotal;

        anio = Integer.parseInt(textoAnio);
        precio = Double.parseDouble(textoPrecio);
        activo = Boolean.parseBoolean(textoActivo);
        sumaTotal = Integer.parseInt(textoPrimerSumando) + Integer.parseInt(textoSegundoSumando);

        System.out.println(anio);
        System.out.println(precio);
        System.out.println(activo);
        System.out.println(sumaTotal);
    }
}
