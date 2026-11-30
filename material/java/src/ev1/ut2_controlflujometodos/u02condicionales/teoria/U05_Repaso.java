package ev1.ut2_controlflujometodos.u02condicionales.teoria;

/**
 * <p><b>OBJETIVO:</b> juntar en un solo programa lo visto en condicionales:
 * {@code if}, {@code else if}, {@code switch}, ternario y condiciones compuestas.</p>
 *
 * <p>Aqui se usa el {@code switch} clasico de {@link U03_Switch}, con {@code break},
 * el de los examenes: sin {@code break}, la ejecucion sigue en el {@code case}
 * de debajo. La version con flechas esta en {@link U04_SwitchExpresion}.</p>
 *
 * @author Agustin. A. Marquez. Pina
 * @since 26/10/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://www.agustinmarquez.dev">Sitio web</a>
 */
public class U05_Repaso {

    public static void main(String[] args) {
        double peso;
        double altura;
        double imc;
        String categoria;
        int mes;
        int anio;
        boolean bisiesto;
        int dias;
        int opcion;
        int x;
        boolean activo;
        double suma;
        String usuario;
        String escrito;
        int z;
        int temperatura;
        String aviso;
        int edad;
        String acceso;
        double media;
        int asistencia;
        boolean promociona;
        int gramos;
        boolean urgente;
        double tarifa;

        /*
        PRIMERA PARTE - Varias franjas con else if.
          Solo entra una rama. El orden importa: de la mas restrictiva a la menos.
        */
        System.out.println("\n--- PRIMERA PARTE: IMC ---");

        peso = 72.5;
        altura = 1.78;
        imc = peso / (altura * altura);
        if (imc < 18.5) {
            categoria = "bajo peso";
        } else if (imc < 25) {
            categoria = "peso normal";
        } else if (imc < 30) {
            categoria = "sobrepeso";
        } else {
            categoria = "obesidad";
        }
        System.out.printf("Peso %.1f kg, altura %.2f m -> IMC %.1f: %s%n",
                peso, altura, imc, categoria);

        /*
        SEGUNDA PARTE - switch con casos agrupados y anio bisiesto.
          Varios case seguidos, sin break, comparten el mismo bloque.
        */
        System.out.println("\n--- SEGUNDA PARTE: Dias del mes ---");

        mes = 2;
        anio = 2024;
        bisiesto = (anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0;
        switch (mes) {
            case 4:
            case 6:
            case 9:
            case 11:
                dias = 30;
                break;
            case 2:
                dias = bisiesto ? 29 : 28;
                break;
            default:
                dias = 31;
                break;
        }
        System.out.println("El mes " + mes + " del anio " + anio + " tiene " + dias + " dias");

        /*
        TERCERA PARTE - Menu. Cada case termina en break.
        */
        System.out.println("\n--- TERCERA PARTE: Menu ---");

        opcion = 2;
        switch (opcion) {
            case 1:
                System.out.println("Has elegido: Ver perfil");
                break;
            case 2:
                System.out.println("Has elegido: Editar datos");
                break;
            case 3:
                System.out.println("Has elegido: Cerrar sesion");
                break;
            default:
                System.out.println("Opcion invalida");
                break;
        }

        /*
        CUARTA PARTE - Errores que salen en el examen.
          En un if de int, = no compila: la condicion tiene que ser boolean.
          Con un boolean, = si compila y ademas cambia la variable.
          Los double no se comparan con ==. Los String se comparan con equals.
          Un rango se escribe con las dos comparaciones unidas por &&.
        */
        System.out.println("\n--- CUARTA PARTE: Cuatro comprobaciones ---");

        x = 3;
        if (x == 5) {
            System.out.println("x vale 5");
        } else {
            System.out.println("x vale " + x + ". En el if se compara con ==");
        }

        activo = true;
        if (activo = false) {
            System.out.println("Este texto no sale: la asignacion vale false");
        }
        System.out.println("activo = false dentro del if dejo activo en " + activo);

        suma = 0.1 + 0.2;
        System.out.println("0.1 + 0.2 == 0.3 -> " + (suma == 0.3));
        System.out.println("con tolerancia     -> " + (Math.abs(suma - 0.3) < 1e-9));

        usuario = "admin";
        escrito = new String("admin");
        System.out.println("== entre textos     -> " + (usuario == escrito));
        System.out.println("equals entre textos -> " + usuario.equals(escrito));

        z = 7;
        if (z >= 0 && z <= 10) {
            System.out.println("z (" + z + ") esta entre 0 y 10");
        }

        /*
        QUINTA PARTE - Anidado, ternario y condiciones compuestas.
        */
        System.out.println("\n--- QUINTA PARTE: Anidado, ternario y tarifa ---");

        temperatura = 28;
        if (temperatura > 30) {
            aviso = "Alerta de calor";
        } else if (temperatura >= 20) {
            aviso = "Dia agradable";
        } else {
            aviso = "Dia fresco";
        }
        System.out.println("Temp " + temperatura + " C -> " + aviso);

        edad = 17;
        acceso = edad >= 18 ? "Acceso permitido" : "Acceso denegado";
        System.out.println("Edad " + edad + ": " + acceso);

        media = 8.2;
        asistencia = 65;
        promociona = (media >= 5 && asistencia >= 80) || media >= 8;
        System.out.printf("media=%.1f asistencia=%d%% -> %s%n",
                media, asistencia, promociona ? "PROMOCIONA" : "NO PROMOCIONA");

        gramos = 1200;
        urgente = true;
        if (gramos <= 500) {
            tarifa = 3.50;
        } else if (gramos <= 2000) {
            tarifa = 6.00;
        } else {
            tarifa = 9.50;
        }
        if (urgente) {
            tarifa = tarifa * 1.40;
        }
        System.out.printf("Paquete %d g, urgente: %s -> %.2f euros%n",
                gramos, urgente ? "si" : "no", tarifa);
    }
}
