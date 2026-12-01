package ev1.ut2_controlflujometodos.u01operadoresybasicos.teoria;

/**
 * OBJETIVO: leer un entero en binario y usar {@code &}, {@code |},
 * {@code ^}, {@code ~}, {@code <<}, {@code >>} y {@code >>>}.
 *
 * Cada bit vale una potencia de 2: 128 64 32 16 8 4 2 1.
 * El 45 es {@code 00101101} porque 32 + 8 + 4 + 1 = 45.
 *
 * 
 *   - {@code &} AND: 1 solo si los dos bits son 1. Apaga y comprueba.
 *   - {@code |} OR: 1 si alguno es 1. Enciende.
 *   - {@code ^} XOR: 1 si los bits son distintos. Invierte el bit elegido.
 *   - {@code ~} NOT: invierte todos los bits.
 *   - {@code x << n} desplaza a la izquierda: equivale a multiplicar por 2^n.
 *   - {@code x >> n} desplaza a la derecha conservando el signo.
 *   - {@code x >>> n} desplaza a la derecha rellenando con ceros. Es propio de Java.
 * 
 *
 * En un {@code int} el desplazamiento usa solo los 5 bits bajos de la
 * distancia ({@code n & 31}). Para ver 8 bits, enmascara con {@code 0xFF}:
 * {@code ~} sobre un {@code int} invierte los 32 bits, no solo los 8 de la derecha.
 *
 * Ejercicios de esta parte: E31 a E40 (bit a bit).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U04_OperadoresBitABit {

    /** Leer. */
    private static final int PERMISO_LEER = 1 << 0;

    /** Escribir. */
    private static final int PERMISO_ESCRIBIR = 1 << 1;

    /** Ejecutar. */
    private static final int PERMISO_EJECUTAR = 1 << 2;

    public static void main(String[] args) {
        int numero;
        int otro;
        int izq;
        int der;
        int x;
        int v;
        int w;
        int permisos;
        String bits;
        int bit;
        int valorBits;

        /*
        PRIMERA PARTE - Ocho bits, el mas significativo a la izquierda.
          Se arma el texto bit a bit (del 7 al 0) para leer el byte.
        */
        System.out.println("--- PRIMERA PARTE: Binario ---\n");

        numero = 45;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((numero >> bit) & 1);
        }
        System.out.println(numero + " en binario = " + bits);

        otro = 12;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((otro >> bit) & 1);
        }
        System.out.println(otro + " en binario = " + bits);
        System.out.println();

        /*
        SEGUNDA PARTE - &  |  ^  ~
          Se muestra solo el byte de la derecha para poder leerlo.
        */
        System.out.println("--- SEGUNDA PARTE: &, |, ^, ~ ---\n");

        izq = 45;
        der = 12;

        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((izq >> bit) & 1);
        }
        System.out.println("a     = " + bits + " (" + izq + ")");

        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((der >> bit) & 1);
        }
        System.out.println("b     = " + bits + " (" + der + ")");

        valorBits = izq & der;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((valorBits >> bit) & 1);
        }
        System.out.println("a & b = " + bits + " (" + valorBits + ")");

        valorBits = izq | der;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((valorBits >> bit) & 1);
        }
        System.out.println("a | b = " + bits + " (" + valorBits + ")");

        valorBits = izq ^ der;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((valorBits >> bit) & 1);
        }
        System.out.println("a ^ b = " + bits + " (" + valorBits + ")");

        valorBits = (~izq) & 0xFF;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((valorBits >> bit) & 1);
        }
        System.out.println("~a    = " + bits + " (" + valorBits + " en 8 bits)");
        System.out.println();

        /*
        TERCERA PARTE - Desplazamientos.
          << y >> sobre positivos coinciden con * y / por potencias de 2.
          >>> rellena con ceros: en un negativo se ve la diferencia con >>.
        */
        System.out.println("--- TERCERA PARTE: << >> >>> ---\n");

        x = 5;
        System.out.println(x + " << 1 = " + (x << 1));
        System.out.println(x + " << 3 = " + (x << 3) + "  (5 * 8)");
        System.out.println("40 >> 1 = " + (40 >> 1));
        System.out.println("40 >> 3 = " + (40 >> 3) + "  (40 / 8)");
        System.out.println("1 << 10 = " + (1 << 10) + "  (2 elevado a 10)");
        System.out.println("-8 >> 1  = " + (-8 >> 1) + "  (conserva el signo)");
        System.out.println("-8 >>> 1 = " + (-8 >>> 1) + "  (rellena con ceros)");
        System.out.println();

        /*
        CUARTA PARTE - Mascaras: un bit concreto.
          ENCENDER el bit n:   valor |= (1 << n)
          APAGAR el bit n:     valor &= ~(1 << n)
          INVERTIR el bit n:   valor ^= (1 << n)
          COMPROBAR el bit n:  (valor >> n) & 1
        */
        System.out.println("--- CUARTA PARTE: Mascaras ---\n");

        v = 0;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((v >> bit) & 1);
        }
        System.out.println("inicial    : " + bits);

        v |= (1 << 3);
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((v >> bit) & 1);
        }
        System.out.println("encender 3 : " + bits);

        v |= (1 << 0);
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((v >> bit) & 1);
        }
        System.out.println("encender 0 : " + bits);

        v ^= (1 << 3);
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((v >> bit) & 1);
        }
        System.out.println("invertir 3 : " + bits);

        v &= ~(1 << 0);
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((v >> bit) & 1);
        }
        System.out.println("apagar 0   : " + bits);

        w = 0x25;
        System.out.println("bit 5 de 0x25 = " + ((w >> 5) & 1) + ", bit 4 = " + ((w >> 4) & 1));
        System.out.println();

        /*
        QUINTA PARTE - Varias opciones en un solo entero.
          Cada permiso ocupa un bit. Es la idea de los permisos rwx.
        */
        System.out.println("--- QUINTA PARTE: Permisos ---\n");

        permisos = PERMISO_LEER | PERMISO_ESCRIBIR;
        bits = "";
        for (bit = 7; bit >= 0; bit--) {
            bits = bits + ((permisos >> bit) & 1);
        }
        System.out.println("permisos = " + permisos + "  " + bits);
        System.out.println("puede leer?     " + ((permisos & PERMISO_LEER) != 0 ? "si" : "no"));
        System.out.println("puede ejecutar? " + ((permisos & PERMISO_EJECUTAR) != 0 ? "si" : "no"));

        permisos |= PERMISO_EJECUTAR;
        permisos &= ~PERMISO_ESCRIBIR;
        System.out.println("tras cambios: leer=" + ((permisos & PERMISO_LEER) != 0 ? "si" : "no")
                + " escribir=" + ((permisos & PERMISO_ESCRIBIR) != 0 ? "si" : "no")
                + " ejecutar=" + ((permisos & PERMISO_EJECUTAR) != 0 ? "si" : "no"));
    }
}
