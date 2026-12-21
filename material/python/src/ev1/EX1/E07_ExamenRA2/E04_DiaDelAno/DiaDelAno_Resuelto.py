"""
Autor: Agustin. A. Marquez. Pina
Contacto: agu1406@outlook.es
Repositorio GitHub: https://github.com/Agu1406/ClasesParticulares
Sitio web: https://www.agustinmarquez.dev

OBJETIVO: Calcula el dia del anio (1-365/366) con validacion y bisiestos.
"""


def es_bisiesto(anio):
    if anio % 400 == 0:
        return True
    if anio % 100 == 0:
        return False
    return anio % 4 == 0


def dias_del_mes(mes, anio):
    if mes == 1 or mes == 3 or mes == 5 or mes == 7 or mes == 8 or mes == 10 or mes == 12:
        return 31
    if mes == 4 or mes == 6 or mes == 9 or mes == 11:
        return 30
    # febrero
    if es_bisiesto(anio):
        return 29
    return 28


def fecha_valida(dia, mes, anio):
    if anio <= 0:
        return False
    if mes < 1 or mes > 12:
        return False
    if dia < 1:
        return False
    return dia <= dias_del_mes(mes, anio)


dia = int(input())
mes = int(input())
anio = int(input())

if not fecha_valida(dia, mes, anio):
    print("Fecha no valida")
else:
    dia_del_anio = 0
    for m in range(1, mes):
        dia_del_anio = dia_del_anio + dias_del_mes(m, anio)
    dia_del_anio = dia_del_anio + dia

    print("Dia del anio:", dia_del_anio)
