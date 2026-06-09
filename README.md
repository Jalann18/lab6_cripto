# Laboratorio 6 - FemtoCTF

Inspirado en [picoCTF](https://picoctf.org/), pero más pequeño aún.

## Contexto

En el siguiente "laboratorio" usted tendrá que explotar las vulnerabilidades en los dos artefactos de este repositorio. Al realizar esto correctamente usted obtendrá una *bandera*, con el formato `UDP{xxxx_xxxxx_xxxx}`.

Deberá desarrollar un informe (no hay template de latex esta vez), con el paso a paso de cada una de las actividades. Si falta explicitar u omite algún paso, será sancionado/a con un descuento en su calificación.

## Actividad 0

Inicie los contenedores con:

```
docker compose up -d
```

## Actividad 1 - Credenciales hardcodeadas

> Usted dispone de una aplicación CLI, que entrega una bandera si el usuario adivina la contraseña. El detalle es que Claude pensó que sería buena idea hardcodearla...

1. Compile el programa y obtenga la contraseña desde el binario. Detalle paso a paso como lo hizo.
  
  Hint: Existirá alguna utilidad para encontrar cadenas de texto en archivos binarios?

  La bandera también está hardcodeada pero no se puede obtener de la misma manera. Indique cuál es la diferencia entre ambos casos.

2. Considerando el alfabeto que usa la contraseña junto con su largo, determine:
  - ¿Cuál es la entropía de la contraseña?
  - ¿Cuál es la entropía por caracter?
  - Si pudiera probar $10^8$ contraseñas por segundo. ¿Cuánto tardaría (en el peor caso) en obtener la contraseña?

3. Use `netcat` para conectarse al puerto `8080` e ingrese la contraseña al programa. Indique los pasos que realizó para obtener la *bandera*.

## Actividad 2 - Inyección SQL

> Le pedimos al practicante que implementara una API. Lamentablemente nunca ha leído el [OWASP TOP 10](https://owasp.org/Top10/2025/)

1. Verifique que la api escuchando en el puerto 3000 funcione bien mediante una petición al endpoint `/api/health`.

2. El endpoint `/api/users`, recibe por *query string* el `id` de un usuario y retorna sus datos. Pruebe con:

  ```
  /api/users?id=1
  ```

  Mediante fuerza bruta, identifique el `id` y el secreto del usuario `admin` (su **primera** bandera). Documente cuanto tardó en realizar esto.

3. Mediante inyección SQL, encuentre segunda bandera (no corresponde a ninguno de los usuarios vistos anteriormente). Extrapolando lo que demoró en encontrar al usuario `admin`. ¿Cuánto habría tardado en realizar esto por fuerza bruta?

4. Explique por qué se puede realizar inyección SQL y que debería modificar en el código fuente para mitigar esta vulnerabilidad.
