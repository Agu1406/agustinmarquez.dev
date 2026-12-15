package ev2.EX2.E03_Examen.E04_VehiculosPeaje;

import java.util.ArrayList;
import java.util.Scanner;

/**
 * OBJETIVO: Peaje con ArrayList y excepcion propia si tipo o ejes no valen.
 *
 * SOLUCIÓN: crearVehiculo lanza TipoInvalidoException; cola en ArrayList.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    /** Crea Coche, Moto o Camion segun el tipo; lanza si el tipo no vale. */
    public static Vehiculo crearVehiculo(String tipo, String matricula, int ejes)
            throws TipoInvalidoException {
        if (tipo.equals("C")) {
            return new Coche(matricula, ejes);
        }
        if (tipo.equals("M")) {
            return new Moto(matricula, ejes);
        }
        if (tipo.equals("T")) {
            return new Camion(matricula, ejes);
        }
        throw new TipoInvalidoException("Tipo invalido: " + tipo);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ArrayList<Vehiculo> cola;
        Vehiculo vehiculo;
        String tipo, matricula, mayorMatricula;
        int cantidad, indice, ejes;
        double total, mayorImporte, importeActual;
        cola = new ArrayList<>();
        total = 0;
        mayorImporte = -1;
        mayorMatricula = "";

        cantidad = teclado.nextInt();
        indice = 0;
        while (indice < cantidad) {
            tipo = teclado.next();
            matricula = teclado.next();
            ejes = teclado.nextInt();
            try {
                vehiculo = crearVehiculo(tipo, matricula, ejes);
                cola.add(vehiculo);
            } catch (TipoInvalidoException error) {
                System.out.println(error.getMessage());
            }
            indice++;
        }

        indice = 0;
        while (indice < cola.size()) {
            vehiculo = cola.get(indice);
            importeActual = vehiculo.importe();
            System.out.printf("%s (%s): %.2f €%n", vehiculo.getMatricula(), vehiculo.tipo(),
                    importeActual);
            total = total + importeActual;
            if (importeActual > mayorImporte) {
                mayorImporte = importeActual;
                mayorMatricula = vehiculo.getMatricula();
            }
            indice++;
        }
        System.out.printf("Total: %.2f €%n", total);
        System.out.println("Mayor peaje: " + mayorMatricula);
    }
}
