package ev3.ut8_frameworksspring.u01spring.ejercicios.resueltos;

/**
 * OBJETIVO: Compara una clase que crea su impuesto con new (acoplada) con otra que lo recibe de fuera (inyectada). Calcula el precio final de 100 euros con IVA general (21) y con IVA reducido (10).
 *
 * SOLUCIÓN: La clase acoplada solo puede usar IVA general. La inyectada recibe un Impuesto y permite cambiar a reducido sin tocar su codigo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_AcopladoVsInyectado_Resuelto {
    interface Impuesto {
        double calcular(double base);
    }

    static class IvaGeneral implements Impuesto {
        @Override
        public double calcular(double base) {
            return base * 0.21;
        }
    }

    static class IvaReducido implements Impuesto {
        @Override
        public double calcular(double base) {
            return base * 0.10;
        }
    }

    static class PrecioAcoplado {
        private final IvaGeneral impuesto = new IvaGeneral();

        double precioFinal(double base) {
            return base + impuesto.calcular(base);
        }
    }

    static class PrecioInyectado {
        private final Impuesto impuesto;

        PrecioInyectado(Impuesto impuesto) {
            this.impuesto = impuesto;
        }

        double precioFinal(double base) {
            return base + impuesto.calcular(base);
        }
    }

    public static void main(String[] args) {
        double base;
        PrecioAcoplado acoplado;
        PrecioInyectado conGeneral;
        PrecioInyectado conReducido;

        base = 100;
        acoplado = new PrecioAcoplado();
        conGeneral = new PrecioInyectado(new IvaGeneral());
        conReducido = new PrecioInyectado(new IvaReducido());

        System.out.println("Acoplado (siempre general): " + acoplado.precioFinal(base));
        System.out.println("Inyectado general: " + conGeneral.precioFinal(base));
        System.out.println("Inyectado reducido: " + conReducido.precioFinal(base));
    }
}
