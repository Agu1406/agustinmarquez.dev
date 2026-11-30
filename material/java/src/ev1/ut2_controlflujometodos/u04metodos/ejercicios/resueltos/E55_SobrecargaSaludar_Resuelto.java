package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

/**
 * OBJETIVO: Crea tres versiones del metodo void saludar: sin parametros (Hola), con un String
 * nombre (Hola, nombre) y con un String y un int veces (repite el saludo). Llamalas desde main.
 *
 * SOLUCIÓN: Sin parametros, con uno o con dos: tres firmas distintas con el mismo nombre. La
 * ultima usa un for para repetir.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E55_SobrecargaSaludar_Resuelto {
    public static void saludar() {
        System.out.println("Hola");
    }

    public static void saludar(String nombre) {
        System.out.println("Hola, " + nombre);
    }

    public static void saludar(String nombre, int veces) {
        int contador;
        for (contador = 0; contador < veces; contador++) {
            saludar(nombre);
        }
    }

    public static void main(String[] args) {
        saludar();
        saludar("Ana");
        saludar("Luis", 3);
    }
}
