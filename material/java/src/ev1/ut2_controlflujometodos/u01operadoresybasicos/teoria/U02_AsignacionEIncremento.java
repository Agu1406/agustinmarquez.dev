package ev1.ut2_controlflujometodos.u01operadoresybasicos.teoria;

/**
 * <p><b>OBJETIVO:</b> usar la asignación compuesta ({@code +=}, {@code -=},
 * {@code *=}, {@code /=}, {@code %=}) y distinguir el incremento prefijo
 * ({@code ++x}) del postfijo ({@code x++}).</p>
 *
 * <p>Como sentencia suelta, {@code x++} y {@code ++x} hacen lo mismo: suman 1.
 * Dentro de otra expresión, el prefijo suma antes de usar el valor y el
 * postfijo usa el valor antiguo y suma después.</p>
 *
 * <p>En Java el orden de evaluación está definido (de izquierda a derecha),
 * pero {@code n = n++} sigue siendo confuso: el incremento se pierde porque
 * la asignación vuelve a guardar el valor antiguo. Una modificación por línea.</p>
 *
 * <p>Ejercicios de esta parte: E11 a E20 (asignación e incremento).</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class U02_AsignacionEIncremento {

    public static void main(String[] args) {
        int valor;
        double saldo;
        int segundos;
        int contador;
        int x;
        int y;
        int copia;
        int n;
        int doble;
        int pares;
        int sumaPares;
        int numero;
        int vidas;
        int suma;

        /*
        PRIMERA PARTE - Asignacion compuesta.
          x += 5   equivale a   x = x + 5
          Lo mismo con  -=  *=  /=  %=
        */
        System.out.println("--- PRIMERA PARTE: Asignacion compuesta ---\n");

        valor = 20;
        System.out.println("valor inicial: " + valor);
        valor += 5;
        System.out.println("valor += 5  -> " + valor);
        valor -= 3;
        System.out.println("valor -= 3  -> " + valor);
        valor *= 2;
        System.out.println("valor *= 2  -> " + valor);
        valor /= 4;
        System.out.println("valor /= 4  -> " + valor);
        valor %= 4;
        System.out.println("valor %= 4  -> " + valor);

        saldo = 1000.0;
        saldo *= 1.05;
        System.out.println("saldo con un 5% de interes: " + saldo);

        segundos = 125;
        segundos %= 60;
        System.out.println("125 segundos, resto al pasar a minutos: " + segundos);
        System.out.println();

        /*
        SEGUNDA PARTE - ++ y -- como sentencia.
          Tres incrementos y un decremento. Prefijo y postfijo coinciden
          cuando la linea no usa el valor para otra cosa.
        */
        System.out.println("--- SEGUNDA PARTE: ++ y -- sueltos ---\n");

        contador = 0;
        contador++;
        contador++;
        ++contador;
        System.out.println("contador tras tres incrementos: " + contador);
        contador--;
        System.out.println("contador tras un decremento: " + contador);
        System.out.println();

        /*
        TERCERA PARTE - Prefijo frente a postfijo.
          y = x++  -> y recibe el valor antiguo y despues x sube.
          y = ++x  -> x sube primero y y recibe el valor nuevo.
        */
        System.out.println("--- TERCERA PARTE: Prefijo y postfijo ---\n");

        x = 5;
        y = x++;
        System.out.println("y = x++  -> y = " + y + ", x = " + x);

        x = 5;
        y = ++x;
        System.out.println("y = ++x  -> y = " + y + ", x = " + x);

        copia = 3;
        System.out.println("println de copia++: " + (copia++));
        System.out.println("despues copia vale: " + copia);
        System.out.println("println de ++copia: " + (++copia));
        System.out.println();

        /*
        CUARTA PARTE - Una modificacion por linea.
          n = n++ guarda el valor de antes del incremento y anula la subida.
          n = ++n si deja el valor nuevo. Escribelo en dos lineas y se lee solo.
        */
        System.out.println("--- CUARTA PARTE: Evitar mezclar ---\n");

        n = 10;
        n = n++;
        System.out.println("n = n++ deja n en " + n);

        n = 10;
        n = ++n;
        System.out.println("n = ++n deja n en " + n);

        n = 10;
        n++;
        doble = n * 2;
        System.out.println("tras n++ en su linea: n = " + n + ", doble = " + doble);
        System.out.println();

        /*
        QUINTA PARTE - Contador y acumulador.
          CONTADOR:    cuenta cuantas veces ocurre algo     -> pares++
          ACUMULADOR:  va sumando valores                   -> suma += numero
        */
        System.out.println("--- QUINTA PARTE: Contador y acumulador ---\n");

        pares = 0;
        sumaPares = 0;
        for (numero = 1; numero <= 10; numero++) {
            if (numero % 2 == 0) {
                pares++;
                sumaPares += numero;
            }
        }
        System.out.println("Entre 1 y 10 hay " + pares + " pares y suman " + sumaPares);

        vidas = 3;
        System.out.print("Vidas restantes: ");
        while (vidas > 0) {
            System.out.print(vidas + " ");
            vidas--;
        }
        System.out.println("(game over)");

        suma = 0;
        for (numero = 1; numero <= 5; numero++) {
            suma += numero;
        }
        System.out.println("Suma del 1 al 5: " + suma);
    }
}
