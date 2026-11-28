# Investigación: Conceptos de Comunicación entre Sistemas

| Concepto | Definición | Relación con el intercambio de datos entre aplicaciones |
| :--- | :--- | :--- |
| **API** | Interfaz de Programación de Aplicaciones: conjunto de reglas, contratos y puntos de acceso que permiten que dos sistemas se comuniquen. | Define cómo una aplicación solicita o envía datos a otra sin necesidad de conocer su código interno. |
| **REST** | Estilo arquitectónico basado en HTTP (`GET`, `POST`, `PUT`, `DELETE`) y recursos identificados mediante URLs. | Permite intercambiar datos de manera ligera y sin estado (*stateless*), usando principalmente JSON. |
| **SOAP** | Protocolo formal basado en XML con reglas estrictas (`Envelope`, `Header`, `Body` y contratos WSDL). | Estandariza el intercambio de mensajes con altos requisitos de seguridad y transacciones empresariales. |
| **JSON** | Formato ligero de texto (`clave: valor`, objetos y arreglos) fácil de leer y procesar en la web. | Es el estándar más utilizado en APIs modernas para transportar estructuras como menús dinámicos. |
| **XML** | Lenguaje de marcado extensible con etiquetas personalizadas y validación mediante esquemas (XSD). | Estructura datos jerárquicos; se utiliza en configuraciones, sistemas heredados y servicios SOAP. |
| **GraphQL** | Lenguaje de consulta para APIs donde el cliente especifica exactamente los campos que necesita. | Evita traer datos innecesarios o hacer múltiples peticiones al resolver estructuras anidadas en una consulta. |
