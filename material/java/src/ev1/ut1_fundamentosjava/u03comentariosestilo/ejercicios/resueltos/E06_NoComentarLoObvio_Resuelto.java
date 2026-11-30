package ev1.ut1_fundamentosjava.u03comentariosestilo.ejercicios.resueltos;

/**
 * OBJETIVO: Calcula el precio final de un producto de 50.0 euros con IVA del 21 por ciento.
 * Declara {@code precioBase}, {@code porcentajeIva} y {@code precioFinal} al inicio y
 * muestra "Precio final: 60.5". Comenta solo el porque del 21 por ciento y no escribas
 * comentarios que repitan lo que ya dice el codigo.
 *
 * SOLUCIÓN: Un buen comentario explica el porque, no el que. Los nombres de las
 * variables ya dicen que contiene cada una, asi que solo se comenta de donde sale el
 * 0.21. Comentar {@code precioBase = 50.0} seria ruido.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E06_NoComentarLoObvio_Resuelto {
    public static void main(String[] args) {
        double precioBase;
        double porcentajeIva;
        double precioFinal;

        precioBase = 50.0;
        // Tipo general del IVA en Espana
        porcentajeIva = 0.21;
        precioFinal = precioBase + precioBase * porcentajeIva;

        System.out.println("Precio final: " + precioFinal);
    }
}
