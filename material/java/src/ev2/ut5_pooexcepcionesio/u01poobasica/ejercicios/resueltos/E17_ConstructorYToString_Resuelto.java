package ev2.ut5_pooexcepcionesio.u01poobasica.ejercicios.resueltos;

/**
 * OBJETIVO: Crea la clase {@code Moto} con {@code matricula} y {@code marca}, un
 * constructor que reciba ambas y un {@code toString} que devuelva
 * {@code Moto{matricula=ABC123, marca=Yamaha}}. Crea una moto e imprímela.
 *
 * SOLUCIÓN: El constructor deja el objeto inicializado y {@code toString} lo convierte en
 * texto. Al imprimir el objeto se usa ese texto directamente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E17_ConstructorYToString_Resuelto {

    static class Moto {
        String matricula;
        String marca;

        Moto(String matricula, String marca) {
            this.matricula = matricula;
            this.marca = marca;
        }

        @Override
        public String toString() {
            return "Moto{matricula=" + matricula + ", marca=" + marca + "}";
        }
    }

    public static void main(String[] args) {
        Moto moto = new Moto("ABC123", "Yamaha");

        System.out.println(moto);
    }
}
