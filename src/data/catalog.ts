import type { ExampleDef, GeneralData, TemplateDef } from '@/types/document';

export const GROUPS: string[] = [
  'Equipo de cómputo',
  'Almacenamiento y accesorios',
  'Accesorios equipo de cómputo',
];

export const TRATAMIENTOS: string[] = [
  'L.C.',
  'Lic.',
  'Mtra.',
  'Mtro.',
  'Dra.',
  'Dr.',
  'Ing.',
  'C.P.',
  'QFB',
];

export const PLAZO_PRESETS = [
  { value: 8, label: '8 sem · general' },
  { value: 10, label: '10 sem · DGOyC v4' },
  { value: 16, label: '16 sem · DGOyC v5B' },
] as const;

export const DEFAULT_GENERAL: GeneralData = {
  articulo: 'la',
  entidad: '',
  proyecto: '',
  tratamiento: '',
  nombre: '',
  cargo: '',
  genero: 'm',
  plazo: 8,
  vigencia: 60,
  direccion: '',
  correos: '',
  fecha: '',
  titulo: '',
  anexoTitulo: 'Anexo 1. Equipamiento',
  antecedentes: '',
  descripcion: '',
  estimacion: '',
  apendiceA: '',
  apendiceB: '',
};

export const BLANK_ANEXO_TEXT = {
  antecedentes:
    'En el marco del Programa PC Puma, orientado a fortalecer el acceso a la tecnología en la Universidad Nacional Autónoma de México (UNAM), se ha identificado la necesidad de ampliar el equipamiento tecnológico en la Facultad de [NOMBRE DE LA FACULTAD]. Esta acción responde a [incremento de matrícula / obsolescencia tecnológica / fortalecimiento académico / necesidades de investigación], con el objetivo de garantizar condiciones adecuadas para el desarrollo de actividades académicas y administrativas.',
  descripcion:
    'El presente proyecto contempla la adquisición de equipos de cómputo portátiles tipo [Chromebook / Laptop / otro], que serán integrados a la infraestructura tecnológica institucional. En este Anexo Técnico se detallan las especificaciones técnicas y requerimientos mínimos de desempeño, a fin de asegurar su compatibilidad, seguridad y adecuada operación dentro del programa institucional. La adquisición propuesta se alinea con los objetivos de mejora continua en la calidad educativa y el fortalecimiento de la investigación.',
};

export const TEMPLATES: Record<string, TemplateDef> = {
  "chromebookEC01": {
    "id": "chromebookEC01",
    "label": "Chromebook PC Puma EC-01",
    "cat": "Cómputo portátil",
    "rows": [
      {
        "c": "Tipo",
        "d": "Equipo de cómputo portátil Chromebook"
      },
      {
        "c": "Procesador",
        "d": "Intel Celeron o MediaTek, compatible con ChromeOS."
      },
      {
        "c": "Memoria RAM",
        "d": "4 GB o superior"
      },
      {
        "c": "Almacenamiento",
        "d": "Interno: 32 GB o superior"
      },
      {
        "c": "Gráficos",
        "d": "Incorporado"
      },
      {
        "c": "Pantalla",
        "d": "11.6″ o superior, resolución HD (1366 × 768) o superior"
      },
      {
        "c": "Cámara",
        "d": "720p o superior"
      },
      {
        "c": "Conectividad",
        "d": "Inalámbrica Wi-Fi 5 (802.11ac) como mínimo"
      },
      {
        "c": "Puertos",
        "d": "Puerto USB Tipo-A: mínimo 1 (uno). Puerto USB Tipo-C: mínimo 1 (uno)."
      },
      {
        "c": "Tarjeta madre",
        "d": "Propietaria del fabricante del equipo"
      },
      {
        "c": "BIOS",
        "d": "Propietario del fabricante del equipo"
      },
      {
        "c": "Alimentación eléctrica",
        "d": "Eliminador o cargador incluido. Conector eléctrico: estándar americano 100–240 Volts."
      },
      {
        "c": "Registro Google",
        "d": "Agregar el Zero Touch Enrollment al dominio especificado."
      },
      {
        "c": "Sistema operativo",
        "d": "Google Chrome OS. Licencia precargada: Google Chrome Education Upgrade (perpetua)."
      },
      {
        "c": "Garantía",
        "d": "1 año de garantía en todos los componentes. El proveedor seleccionado se encargará de gestionar el servicio de garantía durante el período especificado."
      }
    ]
  },
  "chromebook": {
    "id": "chromebook",
    "label": "Chromebook 2 en 1 (FMVZ)",
    "cat": "Cómputo portátil",
    "rows": [
      {
        "c": "Tipo",
        "d": "Equipo de cómputo portátil Chromebook 2 en 1, con capacidad de operación en modo portátil y tableta."
      },
      {
        "c": "Procesador",
        "d": "Procesador Intel o MediaTek, de 8 núcleos o superior, compatible con ChromeOS."
      },
      {
        "c": "Memoria RAM",
        "d": "8 GB"
      },
      {
        "c": "Almacenamiento",
        "d": "64 GB, mediante tecnología de almacenamiento compatible con ChromeOS."
      },
      {
        "c": "Gráficos",
        "d": "Gráficos integrados compatibles con ChromeOS."
      },
      {
        "c": "Pantalla",
        "d": "Pantalla de 11.6 pulgadas o superior, resolución HD (1366 × 768) o superior, tecnología IPS o equivalente."
      },
      {
        "c": "Pantalla táctil",
        "d": "Táctil y multitáctil obligatoria, compatible con ChromeOS."
      },
      {
        "c": "Cámara",
        "d": "Cámara frontal 720p o superior, con mecanismo físico o electrónico de privacidad."
      },
      {
        "c": "Audio",
        "d": "Bocinas estéreo integradas y micrófonos integrados para videoconferencias."
      },
      {
        "c": "Conectividad inalámbrica",
        "d": "Wi-Fi 6 (802.11ax) o superior."
      },
      {
        "c": "Bluetooth",
        "d": "Bluetooth 5.1 o superior."
      },
      {
        "c": "Puertos USB-A",
        "d": "2 puertos USB Tipo-A o superior."
      },
      {
        "c": "Puertos USB-C",
        "d": "2 puertos USB Tipo-C o superior, con capacidad de transferencia de datos y carga del equipo."
      },
      {
        "c": "Salida de video",
        "d": "HDMI o salida de video mediante USB-C/DisplayPort, o tecnología equivalente."
      },
      {
        "c": "Conector de audio",
        "d": "Conector combinado de 3.5 mm para audio y micrófono, o tecnología equivalente."
      },
      {
        "c": "Batería",
        "d": "Batería recargable integrada, con capacidad suficiente para proporcionar una autonomía adecuada para la operación educativa y administrativa del equipo."
      },
      {
        "c": "Cargador",
        "d": "Cargador incluido, compatible con el equipo, con entrada 100–240 V CA, 50–60 Hz."
      },
      {
        "c": "Diseño 2 en 1",
        "d": "Bisagra de 360° o tecnología equivalente, que permita utilizar el equipo en modo portátil y tableta."
      },
      {
        "c": "Lápiz digital",
        "d": "Compatibilidad con lápiz digital/stylus, cuando sea requerido por la convocante."
      },
      {
        "c": "Teclado",
        "d": "Teclado integrado, resistente a derrames o con características equivalentes para uso educativo."
      },
      {
        "c": "Touchpad",
        "d": "Touchpad multitáctil integrado."
      },
      {
        "c": "Seguridad física",
        "d": "Ranura de seguridad física o tecnología equivalente."
      },
      {
        "c": "Licenciamiento",
        "d": "ChromeOS Education Upgrade, o licenciamiento equivalente vigente que permita la administración institucional mediante Google Admin Console."
      },
      {
        "c": "Sistema operativo",
        "d": "Google ChromeOS, con soporte vigente de actualizaciones de seguridad y sistema operativo."
      },
      {
        "c": "Registro Google",
        "d": "El proveedor deberá realizar el Zero Touch Enrollment del equipo en el dominio de Google Workspace/Google Admin Console que determine la UNAM."
      },
      {
        "c": "Durabilidad",
        "d": "Cumplimiento con MIL-STD-810H o equivalente/superior."
      },
      {
        "c": "Garantía",
        "d": "Mínimo 1 año de garantía en todos sus componentes."
      }
    ]
  },
  "chromebookPlus": {
    "id": "chromebookPlus",
    "label": "Chromebook Plus PC Puma EC-02",
    "cat": "Cómputo portátil",
    "rows": [
      {
        "c": "Tipo",
        "d": "Equipo de cómputo portátil Chromebook Plus"
      },
      {
        "c": "Procesador",
        "d": "Intel Core i3 de 12a generación o superior, o AMD Ryzen 3 serie 5000 o superior."
      },
      {
        "c": "Memoria RAM",
        "d": "8 GB o superior"
      },
      {
        "c": "Gráficos",
        "d": "Incorporado"
      },
      {
        "c": "Almacenamiento",
        "d": "Interno: 128 GB o superior"
      },
      {
        "c": "Conectividad",
        "d": "Inalámbrica Wi-Fi 6 como mínimo"
      },
      {
        "c": "Cámara",
        "d": "720p o superior"
      },
      {
        "c": "Pantalla",
        "d": "Full HD de 14″ o superior"
      },
      {
        "c": "Tarjeta madre",
        "d": "Propietaria del fabricante del equipo"
      },
      {
        "c": "BIOS",
        "d": "Propietario del fabricante del equipo"
      },
      {
        "c": "Puertos",
        "d": "Puerto USB Tipo-A: mínimo 1 (uno). Puerto USB Tipo-C: mínimo 1 (uno). HDMI: 1 (uno)."
      },
      {
        "c": "Alimentación eléctrica",
        "d": "Eliminador o cargador incluido. Conector eléctrico: estándar americano 100–240 Volts."
      },
      {
        "c": "Registro Google",
        "d": "Agregar el Zero Touch Enrollment al dominio especificado."
      },
      {
        "c": "Sistema operativo",
        "d": "Google Chrome OS, versión 129 o superior. Idioma: multilenguaje. Licencia precargada: Google Chrome Education Upgrade (perpetua)."
      },
      {
        "c": "Garantía",
        "d": "1 año de garantía en todos los componentes. El proveedor seleccionado se encargará de gestionar el servicio de garantía durante el período especificado."
      }
    ]
  },
  "laptop": {
    "id": "laptop",
    "label": "Laptop regular PC Puma EC-05",
    "cat": "Cómputo portátil",
    "rows": [
      {
        "c": "Tipo",
        "d": "Equipo de cómputo portátil tipo Laptop"
      },
      {
        "c": "Arquitectura",
        "d": "x86 de 64 bits"
      },
      {
        "c": "Procesador",
        "d": "Intel Core i5 de 12va generación o superior o AMD Ryzen 5 o superior."
      },
      {
        "c": "Tarjeta madre",
        "d": "Propietaria del fabricante del equipo"
      },
      {
        "c": "BIOS",
        "d": "Propietario del fabricante del equipo"
      },
      {
        "c": "Gráficos",
        "d": "Integrados"
      },
      {
        "c": "Memoria RAM",
        "d": "8 GB o superior"
      },
      {
        "c": "Almacenamiento",
        "d": "SSD 512 GB o superior"
      },
      {
        "c": "Audio y micrófono",
        "d": "Número de altavoces incorporados: 2. Micrófono incorporado."
      },
      {
        "c": "Conectividad",
        "d": "Wi-Fi 6E (802.11ax). Bluetooth integrado."
      },
      {
        "c": "Puertos y ranuras",
        "d": "Puerto USB Tipo-A: mínimo 2 (dos). Puerto USB Tipo-C: mínimo 1 (uno). HDMI: 1 (uno). Puerto combinado de audio y micrófono: 1 (uno)."
      },
      {
        "c": "Teclado",
        "d": "Idioma: español. Dispositivo apuntador: Touchpad."
      },
      {
        "c": "Pantalla",
        "d": "Dimensiones: 14″ o superior. Resolución mínima: 1920 × 1080 píxeles."
      },
      {
        "c": "Cámara",
        "d": "Frontal Full HD, 720p o superior"
      },
      {
        "c": "Sistema operativo",
        "d": "Microsoft Windows 11. Arquitectura: 64 bits. Idioma: multilenguaje."
      },
      {
        "c": "Alimentación eléctrica",
        "d": "Adaptador AC incluido 100–240 V"
      },
      {
        "c": "Garantía",
        "d": "1 año de garantía en todos los componentes. El proveedor seleccionado se encargará de gestionar el servicio de garantía durante el período especificado."
      }
    ]
  },
  "workstationXR": {
    "id": "workstationXR",
    "label": "Laptop Workstation para Desarrollo XR",
    "cat": "Cómputo portátil",
    "rows": [
      {
        "c": "Tipo",
        "d": "Laptop workstation para desarrollo de experiencias XR (realidad extendida)"
      },
      {
        "c": "Procesador",
        "d": "AMD Ryzen 9"
      },
      {
        "c": "Gráficos",
        "d": "Tarjeta gráfica dedicada NVIDIA GeForce RTX 5070"
      },
      {
        "c": "Memoria RAM",
        "d": "32 GB"
      },
      {
        "c": "Almacenamiento",
        "d": "SSD de alta velocidad"
      },
      {
        "c": "Pantalla",
        "d": "Pantalla de alta resolución apta para desarrollo y visualización de contenido XR"
      },
      {
        "c": "Conectividad",
        "d": "Wi-Fi y Bluetooth integrados. Puertos USB Tipo-A y USB Tipo-C, salida de video HDMI o DisplayPort."
      },
      {
        "c": "Sistema operativo",
        "d": "Microsoft Windows 11, 64 bits"
      },
      {
        "c": "Uso previsto",
        "d": "Desarrollo, compilación y pruebas de aplicaciones de realidad virtual y aumentada."
      },
      {
        "c": "Garantía",
        "d": "1 año de garantía en todos los componentes."
      }
    ]
  },
  "macbook": {
    "id": "macbook",
    "label": "MacBook Neo 13″ (Apple A18 Pro)",
    "cat": "Apple",
    "rows": [
      {
        "c": "Tipo",
        "d": "Equipo de cómputo portátil MacBook Neo de 13″"
      },
      {
        "c": "Procesador",
        "d": "Chip Apple A18 Pro"
      },
      {
        "c": "Memoria RAM",
        "d": "8 GB"
      },
      {
        "c": "Almacenamiento",
        "d": "SSD de 256 GB"
      },
      {
        "c": "Pantalla",
        "d": "Liquid Retina de 13″ con tecnología IPS, resolución 2408 × 1506"
      },
      {
        "c": "Cámara",
        "d": "Cámara frontal integrada"
      },
      {
        "c": "Conectividad",
        "d": "Wi-Fi 6E (802.11ax)"
      },
      {
        "c": "Batería",
        "d": "Hasta 16 horas de duración"
      },
      {
        "c": "Teclado",
        "d": "Español (América Latina)"
      },
      {
        "c": "Sistema operativo",
        "d": "macOS"
      },
      {
        "c": "Enrolamiento",
        "d": "Enrolado en Apple School Manager (ASM) y listo para administración MDM."
      },
      {
        "c": "Garantía",
        "d": "1 año"
      }
    ]
  },
  "macbookAirM5": {
    "id": "macbookAirM5",
    "label": "MacBook Air M5 · 16 GB · 512 GB",
    "cat": "Apple",
    "rows": [
      {
        "c": "Tipo",
        "d": "Equipo de cómputo portátil MacBook Air"
      },
      {
        "c": "Procesador",
        "d": "Chip Apple M5"
      },
      {
        "c": "Memoria RAM",
        "d": "16 GB de memoria unificada"
      },
      {
        "c": "Almacenamiento",
        "d": "SSD de 512 GB"
      },
      {
        "c": "Pantalla",
        "d": "Liquid Retina con tecnología IPS y True Tone"
      },
      {
        "c": "Cámara",
        "d": "Cámara frontal integrada Full HD"
      },
      {
        "c": "Conectividad",
        "d": "Wi-Fi 6E (802.11ax). Bluetooth integrado."
      },
      {
        "c": "Puertos",
        "d": "Puertos USB-C / Thunderbolt y conector de carga MagSafe."
      },
      {
        "c": "Teclado",
        "d": "Español (América Latina), retroiluminado"
      },
      {
        "c": "Sistema operativo",
        "d": "macOS"
      },
      {
        "c": "Enrolamiento",
        "d": "Enrolado en Apple School Manager (ASM) y listo para administración MDM."
      },
      {
        "c": "Garantía",
        "d": "1 año"
      }
    ]
  },
  "ipad": {
    "id": "ipad",
    "label": "iPad 11″ (2025) A16",
    "cat": "Apple",
    "warn": "Inconsistencia conocida en el documento fuente: las cantidades en letra de la memoria RAM y del almacenamiento no coinciden con las cifras indicadas. Verifica la RAM y el almacenamiento antes de enviar.",
    "rows": [
      {
        "c": "Tipo",
        "d": "iPad 11″"
      },
      {
        "c": "Procesador",
        "d": "Chip A16"
      },
      {
        "c": "Memoria RAM",
        "d": "6 GB"
      },
      {
        "c": "Almacenamiento",
        "d": "128 GB"
      },
      {
        "c": "Conectividad",
        "d": "Wi-Fi 6E (802.11ax)"
      },
      {
        "c": "Puertos y ranuras",
        "d": "USB-C con soporte Thunderbolt 4"
      },
      {
        "c": "Pantalla",
        "d": "11″ Pantalla Liquid Retina Multi-Touch. Resolución: 2360 × 1540 píxeles mínimo. Colores sRGB, True Tone."
      },
      {
        "c": "Cámara",
        "d": "Gran angular de 12 MP, video 4K. Frontal: 12 MP ultra gran angular."
      },
      {
        "c": "Sistema operativo",
        "d": "iPadOS"
      },
      {
        "c": "Incluido",
        "d": "iPad, cable de carga USB-C (1 m) y adaptador de corriente USB-C de 20 W."
      },
      {
        "c": "Garantía",
        "d": "1 año"
      }
    ]
  },
  "ipad11gen": {
    "id": "ipad11gen",
    "label": "iPad 11th Generation",
    "cat": "Apple",
    "warn": "Inconsistencia conocida en el documento fuente: las cantidades en letra de la memoria RAM y del almacenamiento no coinciden con las cifras indicadas. Verifica la RAM y el almacenamiento antes de enviar.",
    "rows": [
      {
        "c": "Tipo",
        "d": "iPad (11ª generación)"
      },
      {
        "c": "Procesador",
        "d": "Chip A16"
      },
      {
        "c": "Pantalla",
        "d": "11″ Liquid Retina Multi-Touch, resolución 2360 × 1540 píxeles, True Tone"
      },
      {
        "c": "Cámara",
        "d": "Gran angular de 12 MP, video 4K. Frontal: 12 MP ultra gran angular."
      },
      {
        "c": "Conectividad",
        "d": "Wi-Fi 6 (802.11ax). Bluetooth integrado."
      },
      {
        "c": "Puertos y ranuras",
        "d": "USB-C"
      },
      {
        "c": "Sistema operativo",
        "d": "iPadOS"
      },
      {
        "c": "Enrolamiento",
        "d": "Enrolado en Apple School Manager (ASM) y listo para administración MDM."
      },
      {
        "c": "Incluido",
        "d": "iPad, cable de carga USB-C (1 m) y adaptador de corriente USB-C de 20 W."
      },
      {
        "c": "Garantía",
        "d": "1 año"
      }
    ]
  },
  "iphone17": {
    "id": "iphone17",
    "label": "iPhone 17 · 256 GB",
    "cat": "Apple",
    "rows": [
      {
        "c": "Tipo",
        "d": "Teléfono inteligente iPhone 17"
      },
      {
        "c": "Almacenamiento",
        "d": "256 GB"
      },
      {
        "c": "Pantalla",
        "d": "Pantalla Super Retina XDR con ProMotion"
      },
      {
        "c": "Cámara",
        "d": "Sistema de cámaras traseras de alta resolución y cámara frontal, conforme a la configuración del modelo"
      },
      {
        "c": "Conectividad",
        "d": "5G, Wi-Fi y Bluetooth integrados"
      },
      {
        "c": "Puertos",
        "d": "USB-C"
      },
      {
        "c": "Sistema operativo",
        "d": "iOS, última versión disponible al momento de la entrega"
      },
      {
        "c": "Enrolamiento",
        "d": "Enrolado en Apple School Manager (ASM) y listo para administración MDM."
      },
      {
        "c": "Garantía",
        "d": "1 año"
      }
    ]
  },
  "watchSE3": {
    "id": "watchSE3",
    "label": "Apple Watch SE 3",
    "cat": "Apple",
    "rows": [
      {
        "c": "Tipo",
        "d": "Reloj inteligente Apple Watch SE (3ª generación)"
      },
      {
        "c": "Pantalla",
        "d": "Pantalla Retina siempre activa"
      },
      {
        "c": "Sensores",
        "d": "Sensores de actividad, frecuencia cardíaca y sueño integrados"
      },
      {
        "c": "Conectividad",
        "d": "Wi-Fi y Bluetooth integrados; compatibilidad con iPhone"
      },
      {
        "c": "Sistema operativo",
        "d": "watchOS, última versión disponible al momento de la entrega"
      },
      {
        "c": "Incluido",
        "d": "Apple Watch, correa y cable de carga magnético"
      },
      {
        "c": "Garantía",
        "d": "1 año"
      }
    ]
  },
  "visionPro": {
    "id": "visionPro",
    "label": "Apple Vision Pro",
    "cat": "Apple",
    "rows": [
      {
        "c": "Tipo",
        "d": "Visor de cómputo espacial Apple Vision Pro"
      },
      {
        "c": "Procesador",
        "d": "Chip Apple de la familia M, conforme a la configuración del modelo"
      },
      {
        "c": "Pantallas",
        "d": "Sistema de pantallas micro-OLED de ultra alta resolución"
      },
      {
        "c": "Sensores y cámaras",
        "d": "Sistema de cámaras y sensores para seguimiento ocular, de manos y del entorno"
      },
      {
        "c": "Audio",
        "d": "Audio espacial integrado"
      },
      {
        "c": "Conectividad",
        "d": "Wi-Fi y Bluetooth integrados"
      },
      {
        "c": "Sistema operativo",
        "d": "visionOS, última versión disponible al momento de la entrega"
      },
      {
        "c": "Enrolamiento",
        "d": "Enrolado en Apple School Manager (ASM) y listo para administración MDM."
      },
      {
        "c": "Garantía",
        "d": "1 año"
      }
    ]
  },
  "pixel10a": {
    "id": "pixel10a",
    "label": "Google Pixel 10a",
    "cat": "Telefonía",
    "rows": [
      {
        "c": "Tipo",
        "d": "Teléfono inteligente Google Pixel 10a"
      },
      {
        "c": "Procesador",
        "d": "Procesador Google Tensor, conforme a la configuración del modelo"
      },
      {
        "c": "Pantalla",
        "d": "Pantalla OLED de alta resolución"
      },
      {
        "c": "Cámara",
        "d": "Sistema de cámara trasera y cámara frontal, conforme a la configuración del modelo"
      },
      {
        "c": "Conectividad",
        "d": "5G, Wi-Fi y Bluetooth integrados"
      },
      {
        "c": "Puertos",
        "d": "USB-C"
      },
      {
        "c": "Sistema operativo",
        "d": "Android, última versión disponible al momento de la entrega, con actualizaciones de seguridad vigentes"
      },
      {
        "c": "Registro Google",
        "d": "Equipo apto para enrolamiento y administración institucional (Zero Touch Enrollment), cuando aplique."
      },
      {
        "c": "Garantía",
        "d": "1 año"
      }
    ]
  },
  "locker": {
    "id": "locker",
    "label": "Locker de autopréstamo (20 laptops)",
    "cat": "Resguardo y carga",
    "warn": "Inconsistencia conocida en los documentos fuente: el locker se describe para 20 equipos, pero en algunos documentos se mencionan 32 compartimentos. Verifica la capacidad y el número de compartimentos antes de enviar.",
    "rows": [
      {
        "c": "Tipo",
        "d": "Contenedor tipo locker inteligente para resguardo y carga de equipos de cómputo tipo laptop, con interfaz de autopréstamo conectada al sistema de préstamo institucional."
      },
      {
        "c": "Capacidad",
        "d": "Almacenamiento y carga de 20 (veinte) equipos de cómputo tipo laptop."
      },
      {
        "c": "Dimensiones de ranura para equipo",
        "d": "Altura: 25 cm. Ancho: 2.0 cm. Fondo: 38 cm."
      },
      {
        "c": "Compartimentos",
        "d": "Compartimentos individuales, fijos e independientes, destinados al resguardo y carga de cada equipo."
      },
      {
        "c": "Puertas",
        "d": "Cada compartimento deberá contar con puerta independiente, con apertura y cierre mediante sistema de control electrónico, de acuerdo con la operación del sistema de autopréstamo."
      },
      {
        "c": "Interfaz de autopréstamo",
        "d": "Deberá contar con una interfaz electrónica integrada para permitir al usuario realizar el proceso de préstamo y devolución de equipos de manera autónoma."
      },
      {
        "c": "Escáner / lector QR",
        "d": "Deberá incorporar lector óptico para códigos QR, destinado a la identificación y validación del usuario durante el proceso de préstamo y/o devolución."
      },
      {
        "c": "Pantalla de usuario",
        "d": "Pantalla táctil o interfaz equivalente para mostrar instrucciones, identificación del usuario, disponibilidad de equipos, confirmación del préstamo y mensajes relacionados con la operación del módulo."
      },
      {
        "c": "Sistema de apertura electrónica",
        "d": "Sistema de control electrónico que permita habilitar únicamente el compartimento correspondiente al equipo asignado por el sistema de préstamo."
      },
      {
        "c": "Control de estado",
        "d": "El sistema deberá permitir identificar el estado de cada compartimento/equipo, incluyendo como mínimo: disponible, prestado y en devolución/carga."
      },
      {
        "c": "Ventilación",
        "d": "Mediante orificios distribuidos en el gabinete para favorecer la ventilación de los equipos durante su almacenamiento y carga."
      },
      {
        "c": "Ranuras para almacenamiento y carga",
        "d": "Deberán ser fijas e independientes, con protección plástica o material similar para evitar daños en los equipos."
      },
      {
        "c": "Material",
        "d": "Acero laminado calibre 18 o superior, sin exceder el peso máximo establecido para el gabinete."
      },
      {
        "c": "Pintura",
        "d": "Pintura electrostática color gris."
      },
      {
        "c": "Alimentación eléctrica",
        "d": "Alimentación mediante cable de uso rudo."
      },
      {
        "c": "Interruptor general",
        "d": "Deberá contar con interruptor general ubicado en la parte posterior, con sistema de temporizador para programar la carga de los equipos."
      },
      {
        "c": "Distribución eléctrica",
        "d": "20 tomas de corriente a 110 V independientes, mediante PDU (Power Distribution Unit) de propósito específico. No se aceptarán barras multicontacto de uso doméstico. Deberá soportar la conexión simultánea de 20 equipos de cómputo."
      },
      {
        "c": "Tipo de contacto",
        "d": "NEMA 5-15P."
      },
      {
        "c": "Conectividad",
        "d": "Deberá contar con conectividad de red necesaria para la comunicación entre la interfaz de autopréstamo, el sistema de gestión y el mecanismo de control de los compartimentos."
      },
      {
        "c": "Integración con sistema de préstamo",
        "d": "El módulo deberá permitir la comunicación con el sistema institucional de préstamo, para validar usuarios, asignar equipos, registrar préstamos y devoluciones y controlar la apertura de los compartimentos correspondientes."
      },
      {
        "c": "Seguridad",
        "d": "El acceso a los compartimentos deberá estar controlado electrónicamente y vinculado al proceso de autenticación/validación realizado en la interfaz de autopréstamo."
      },
      {
        "c": "Garantía",
        "d": "1 (un) año en todas sus partes."
      }
    ]
  },
  "carrito20": {
    "id": "carrito20",
    "label": "Contenedor móvil · 20 laptops 15.6″",
    "cat": "Resguardo y carga",
    "rows": [
      {
        "c": "Tipo",
        "d": "Contenedor móvil tipo carrito para resguardo y carga de equipos de cómputo móvil"
      },
      {
        "c": "Capacidad",
        "d": "Almacenamiento y carga de 20 (veinte) equipos de cómputo tipo laptop de hasta 15.6″"
      },
      {
        "c": "Dimensiones",
        "d": "Ranuras individuales con espacio para el equipo y su cargador, conforme a equipos de 15.6″."
      },
      {
        "c": "Composición física",
        "d": "Puertas frontales. Ruedas: cuatro de uso rudo (dos fijas y dos giratorias), incluir sistema de freno. Ventilación: mediante orificios distribuidos en el gabinete. Seguridad: cerradura con llave y al menos una copia. Ranuras para almacenamiento y carga: fijas e independientes, con protección plástica o similar para evitar daños en los equipos."
      },
      {
        "c": "Material",
        "d": "Acero laminado calibre 18 o superior, sin exceder el peso máximo. Pintura electrostática color gris."
      },
      {
        "c": "Alimentación y distribución eléctrica",
        "d": "Alimentación: con cable de uso rudo. Interruptor general: debe contar con uno en la parte posterior, con sistema de temporizador para programar la carga. Distribución: 20 tomas de corriente a 110 V independientes mediante PDU (Power Distribution Unit) de propósito específico. NO se aceptarán barras multicontacto de uso doméstico. Debe soportar la conexión simultánea de 20 equipos de cómputo. Tipo de contacto: NEMA 5-15P."
      },
      {
        "c": "Garantía",
        "d": "Un año en todas sus partes"
      }
    ]
  },
  "carrito30chromebook": {
    "id": "carrito30chromebook",
    "label": "Contenedor móvil · 30 Chromebook",
    "cat": "Resguardo y carga",
    "rows": [
      {
        "c": "Tipo",
        "d": "Contenedor móvil tipo carrito para resguardo y carga de equipos Chromebook"
      },
      {
        "c": "Capacidad",
        "d": "Almacenamiento y carga de 30 (treinta) equipos Chromebook"
      },
      {
        "c": "Dimensiones",
        "d": "Ranuras individuales con espacio para el equipo y su cargador."
      },
      {
        "c": "Composición física",
        "d": "Puertas: máximo dos frontales. Ruedas: cuatro de uso rudo (dos fijas y dos giratorias), incluir sistema de freno. Ventilación: mediante orificios distribuidos en el gabinete. Seguridad: cerradura con llave y al menos una copia. Ranuras para almacenamiento y carga: fijas e independientes, con protección plástica o similar para evitar daños en los equipos."
      },
      {
        "c": "Material",
        "d": "Acero laminado calibre 18 o superior, sin exceder el peso máximo. Pintura electrostática color gris."
      },
      {
        "c": "Alimentación y distribución eléctrica",
        "d": "Alimentación: con cable de uso rudo. Interruptor general: debe contar con uno en la parte posterior, con sistema de temporizador para programar la carga. Distribución: 30 tomas de corriente a 110 V independientes mediante PDU (Power Distribution Unit) de propósito específico. NO se aceptarán barras multicontacto de uso doméstico. Debe soportar la conexión simultánea de 30 equipos. Tipo de contacto: NEMA 5-15P."
      },
      {
        "c": "Garantía",
        "d": "Un año en todas sus partes"
      }
    ]
  },
  "carrito": {
    "id": "carrito",
    "label": "Contenedor móvil · 30 laptops 14–15.6″",
    "cat": "Resguardo y carga",
    "rows": [
      {
        "c": "Tipo",
        "d": "Contenedor móvil tipo carrito para resguardo y carga de equipos de cómputo móvil"
      },
      {
        "c": "Capacidad",
        "d": "Almacenamiento y carga de 30 (treinta) equipos de cómputo tipo laptop de 14 a 15.6″"
      },
      {
        "c": "Dimensiones",
        "d": "Dimensiones mínimas de ranura para equipo: Altura: 25.5 cm. Ancho: 2.5 cm. Fondo: 38 cm. Espacio de almacenamiento y organización de 30 cargadores."
      },
      {
        "c": "Composición física",
        "d": "Puertas: máximo dos frontales. Ruedas: cuatro de uso rudo (dos fijas y dos giratorias), incluir sistema de freno. Ventilación: mediante orificios distribuidos en el gabinete. Seguridad: cerradura con llave y al menos una copia. Ranuras para almacenamiento y carga de equipo: fijas e independientes, con protección plástica o similar para evitar daños en los equipos."
      },
      {
        "c": "Material",
        "d": "Acero laminado calibre 18 o superior, sin exceder el peso máximo. Pintura electrostática color gris."
      },
      {
        "c": "Alimentación y distribución eléctrica",
        "d": "Alimentación: con cable de uso rudo. Interruptor general: debe contar con uno en la parte posterior, con sistema de temporizador para programar la carga. Distribución: 30 tomas de corriente a 110 V independientes mediante PDU (Power Distribution Unit) de propósito específico. NO se aceptarán barras multicontacto de uso doméstico. Debe soportar la conexión simultánea de 30 equipos de cómputo. Tipo de contacto: NEMA 5-15P."
      },
      {
        "c": "Garantía",
        "d": "Un año en todas sus partes"
      }
    ]
  },
  "carritoQuest": {
    "id": "carritoQuest",
    "label": "Carrito para visores Meta Quest 3S",
    "cat": "Resguardo y carga",
    "rows": [
      {
        "c": "Tipo",
        "d": "Carrito móvil para resguardo, transporte y carga de visores de realidad virtual Meta Quest 3S y sus controles"
      },
      {
        "c": "Capacidad",
        "d": "Compartimentos individuales para visores Meta Quest 3S y pares de controles"
      },
      {
        "c": "Composición física",
        "d": "Gabinete móvil con ruedas de uso rudo y sistema de freno. Compartimentos con protección acolchada o material similar para evitar daños en los visores. Seguridad: cerradura con llave y al menos una copia."
      },
      {
        "c": "Ventilación",
        "d": "Mediante orificios distribuidos en el gabinete para favorecer la ventilación durante la carga."
      },
      {
        "c": "Material",
        "d": "Acero laminado o material de resistencia equivalente. Pintura electrostática."
      },
      {
        "c": "Alimentación y distribución eléctrica",
        "d": "Alimentación con cable de uso rudo. Distribución eléctrica mediante PDU de propósito específico con tomas suficientes para la carga simultánea de los visores. Tipo de contacto: NEMA 5-15P."
      },
      {
        "c": "Garantía",
        "d": "Un año en todas sus partes"
      }
    ]
  },
  "camara": {
    "id": "camara",
    "label": "Cámara Meraki MV32 360°",
    "cat": "Videovigilancia",
    "rows": [
      {
        "c": "Tipo",
        "d": "Cámara fisheye de 360°"
      },
      {
        "c": "Capacidad de almacenamiento",
        "d": "256 GB"
      },
      {
        "c": "Resolución",
        "d": "Sensor de 8.4 MP, 2058 × 2058 píxeles"
      },
      {
        "c": "Conectividad",
        "d": "Wi-Fi 802.11ac. Ethernet Gigabit (GbE) con alimentación a través de Ethernet (PoE)."
      },
      {
        "c": "Audio",
        "d": "Micrófono integrado"
      },
      {
        "c": "Almacenamiento de video continuo",
        "d": "Hasta 20 días 24/7"
      },
      {
        "c": "Alimentación eléctrica",
        "d": "12.95 W máximo vía 802.3af"
      },
      {
        "c": "Garantía",
        "d": "5 años de garantía en hardware"
      }
    ]
  },
  "licMV": {
    "id": "licMV",
    "label": "Licencia Meraki MV",
    "cat": "Licenciamiento",
    "rows": [
      {
        "c": "Tipo",
        "d": "Licencia de administración para Meraki 360 degree MV32 Mini Dome Camera"
      },
      {
        "c": "Periodo de suscripción",
        "d": "5 (cinco) años"
      },
      {
        "c": "Plataforma",
        "d": "Meraki"
      },
      {
        "c": "Servicios",
        "d": "Soporte. Tablero de administración y monitoreo. Actualizaciones incluidas. Herramientas de diagnóstico."
      }
    ]
  },
  "merakiSM": {
    "id": "merakiSM",
    "label": "Licenciamiento MDM Meraki System Manager · 5 años",
    "cat": "Licenciamiento",
    "warn": "Inconsistencia conocida en un documento fuente (Facultad de Ciencias): el licenciamiento MDM se cotiza para 60 licencias, pero el requerimiento lista 43 dispositivos. Verifica que la cantidad de licencias coincida con el número de equipos.",
    "rows": [
      {
        "c": "Tipo",
        "d": "Licencia de administración MDM"
      },
      {
        "c": "Periodo de suscripción",
        "d": "5 (cinco) años"
      },
      {
        "c": "Plataforma",
        "d": "Meraki"
      },
      {
        "c": "Servicios",
        "d": "Soporte. Tablero de administración y monitoreo. Actualizaciones incluidas. Herramientas de diagnóstico."
      }
    ]
  },
  "scalefusion": {
    "id": "scalefusion",
    "label": "Licenciamiento Scalefusion Enterprise · 5 años",
    "cat": "Licenciamiento",
    "warn": "Inconsistencia conocida en los documentos del Instituto de Matemáticas: algunos documentos indican licenciamiento MDM Jamf y otros Scalefusion para el mismo proyecto. Confirma cuál plataforma MDM aplica antes de enviar.",
    "rows": [
      {
        "c": "Suscripción",
        "d": "Licencias originales de Scalefusion Enterprise, con licenciamiento por dispositivo."
      },
      {
        "c": "Vigencia",
        "d": "Suscripción prepagada por 5 años (60 meses continuos), incluyendo actualizaciones y soporte técnico conforme a las condiciones del fabricante."
      },
      {
        "c": "Administración de dispositivos",
        "d": "Administración centralizada de dispositivos compatibles, configuración de políticas institucionales, restricciones de uso y gestión de aplicaciones."
      },
      {
        "c": "Seguridad y control",
        "d": "Aplicación de políticas de seguridad, modo quiosco, control remoto y automatización, conforme a las funcionalidades del plan Enterprise."
      },
      {
        "c": "Inventario y reportes",
        "d": "Gestión del inventario, supervisión del estado de los dispositivos y generación de reportes administrativos."
      },
      {
        "c": "Entrega y activación",
        "d": "Activación de las licencias contratadas en la cuenta institucional designada, con evidencia de vigencia y funcionalidades contratadas."
      },
      {
        "c": "Geofencing (Geocercas)",
        "d": "Deberá permitir la delimitación de zonas geográficas virtuales, el monitoreo de ubicación de los dispositivos compatibles y la generación de alertas al entrar o salir de las áreas definidas, conforme a las funcionalidades del plan Scalefusion Enterprise."
      }
    ]
  },
  "jamf": {
    "id": "jamf",
    "label": "Licenciamiento Jamf · 5 años",
    "cat": "Licenciamiento",
    "warn": "Inconsistencia conocida en los documentos del Instituto de Matemáticas: algunos documentos indican licenciamiento MDM Jamf y otros Scalefusion para el mismo proyecto. Confirma cuál plataforma MDM aplica antes de enviar.",
    "rows": [
      {
        "c": "Suscripción",
        "d": "Licencia original Jamf (Jamf Pro o Jamf School) en modalidad de suscripción comercial/educativa por dispositivo."
      },
      {
        "c": "Vigencia",
        "d": "Licenciamiento prepagado por un período obligatorio de 5 años (60 meses de suscripción ininterrumpida), con acceso garantizado a todas las actualizaciones del sistema."
      },
      {
        "c": "Integración",
        "d": "Soporte completo con Apple School Manager (ABM) para enrolamiento automatizado en masa sin contacto (Zero-Touch Deployment)."
      },
      {
        "c": "Alcance",
        "d": "Gestión e inventario de hardware/software y enrolamiento automatizado en volumen (DEP/VPP) de los dispositivos institucionales."
      }
    ]
  },
  "etiquetas": {
    "id": "etiquetas",
    "label": "Etiquetas de identificación",
    "cat": "Accesorios",
    "rows": [
      {
        "c": "Tipo",
        "d": "Paquete de identificación de dispositivos"
      },
      {
        "c": "Tipo de identificación",
        "d": "Etiqueta"
      },
      {
        "c": "Material",
        "d": "3M - Floor Graphic, impresión en alta resolución floorgraphic"
      },
      {
        "c": "Diseño",
        "d": "Distintos diseños, incluir recorte de contorno"
      }
    ]
  },
  "srvDgoycS01": {
    "id": "srvDgoycS01",
    "label": "Servidor DGOyC v5B · S-01 Controlador de dominio",
    "cat": "Servidores DGOyC v5B",
    "rows": [
      {
        "c": "Tipo",
        "d": "Servidor S-01 para controlador de dominio"
      },
      {
        "c": "Función",
        "d": "Servicios de directorio, autenticación de usuarios y políticas de dominio para la red institucional."
      },
      {
        "c": "Procesador",
        "d": "Procesador de clase servidor, conforme a la configuración requerida en el anexo DGOyC v5B."
      },
      {
        "c": "Memoria RAM",
        "d": "Memoria ECC de clase servidor"
      },
      {
        "c": "Almacenamiento",
        "d": "Arreglo de discos con redundancia (RAID) para sistema y datos"
      },
      {
        "c": "Red",
        "d": "Interfaces de red Gigabit Ethernet redundantes"
      },
      {
        "c": "Fuente de poder",
        "d": "Fuentes de poder redundantes hot-swap"
      },
      {
        "c": "Formato",
        "d": "Montaje en rack, con rieles incluidos"
      },
      {
        "c": "Sistema operativo",
        "d": "Sistema operativo de servidor con licenciamiento incluido, según el anexo fuente."
      },
      {
        "c": "Garantía y soporte",
        "d": "Garantía y soporte del fabricante conforme al anexo DGOyC v5B."
      }
    ]
  },
  "srvDgoycS02": {
    "id": "srvDgoycS02",
    "label": "Servidor DGOyC v5B · S-02 Página web",
    "cat": "Servidores DGOyC v5B",
    "rows": [
      {
        "c": "Tipo",
        "d": "Servidor S-02 para página web"
      },
      {
        "c": "Función",
        "d": "Alojamiento del sitio y servicios web institucionales."
      },
      {
        "c": "Procesador",
        "d": "Procesador de clase servidor, conforme a la configuración requerida en el anexo DGOyC v5B."
      },
      {
        "c": "Memoria RAM",
        "d": "Memoria ECC de clase servidor"
      },
      {
        "c": "Almacenamiento",
        "d": "Arreglo de discos con redundancia (RAID) para sistema y datos"
      },
      {
        "c": "Red",
        "d": "Interfaces de red Gigabit Ethernet redundantes"
      },
      {
        "c": "Fuente de poder",
        "d": "Fuentes de poder redundantes hot-swap"
      },
      {
        "c": "Formato",
        "d": "Montaje en rack, con rieles incluidos"
      },
      {
        "c": "Sistema operativo",
        "d": "Sistema operativo de servidor con licenciamiento incluido, según el anexo fuente."
      },
      {
        "c": "Garantía y soporte",
        "d": "Garantía y soporte del fabricante conforme al anexo DGOyC v5B."
      }
    ]
  },
  "srvDgoycS03": {
    "id": "srvDgoycS03",
    "label": "Servidor DGOyC v5B · S-03 Virtualizador",
    "cat": "Servidores DGOyC v5B",
    "rows": [
      {
        "c": "Tipo",
        "d": "Servidor S-03 virtualizador (hipervisor)"
      },
      {
        "c": "Función",
        "d": "Consolidación y operación de máquinas virtuales de los servicios institucionales."
      },
      {
        "c": "Procesador",
        "d": "Procesadores de clase servidor con soporte de virtualización por hardware, conforme al anexo DGOyC v5B."
      },
      {
        "c": "Memoria RAM",
        "d": "Memoria ECC de alta capacidad para operación simultánea de máquinas virtuales"
      },
      {
        "c": "Almacenamiento",
        "d": "Arreglo de discos con redundancia (RAID) y capacidad para imágenes y máquinas virtuales"
      },
      {
        "c": "Red",
        "d": "Interfaces de red Gigabit Ethernet redundantes"
      },
      {
        "c": "Fuente de poder",
        "d": "Fuentes de poder redundantes hot-swap"
      },
      {
        "c": "Formato",
        "d": "Montaje en rack, con rieles incluidos"
      },
      {
        "c": "Virtualización",
        "d": "Hipervisor con licenciamiento incluido, según el anexo fuente."
      },
      {
        "c": "Garantía y soporte",
        "d": "Garantía y soporte del fabricante conforme al anexo DGOyC v5B."
      }
    ]
  },
  "srvDgoycS04": {
    "id": "srvDgoycS04",
    "label": "Servidor DGOyC v5B · S-04 Base de datos",
    "cat": "Servidores DGOyC v5B",
    "rows": [
      {
        "c": "Tipo",
        "d": "Servidor S-04 para base de datos"
      },
      {
        "c": "Función",
        "d": "Operación del motor de base de datos y servicios de datos institucionales."
      },
      {
        "c": "Procesador",
        "d": "Procesador de clase servidor, conforme a la configuración requerida en el anexo DGOyC v5B."
      },
      {
        "c": "Memoria RAM",
        "d": "Memoria ECC de clase servidor"
      },
      {
        "c": "Almacenamiento",
        "d": "Arreglo de discos de alto desempeño con redundancia (RAID) para datos y bitácoras"
      },
      {
        "c": "Red",
        "d": "Interfaces de red Gigabit Ethernet redundantes"
      },
      {
        "c": "Fuente de poder",
        "d": "Fuentes de poder redundantes hot-swap"
      },
      {
        "c": "Formato",
        "d": "Montaje en rack, con rieles incluidos"
      },
      {
        "c": "Sistema operativo",
        "d": "Sistema operativo de servidor con licenciamiento incluido, según el anexo fuente."
      },
      {
        "c": "Garantía y soporte",
        "d": "Garantía y soporte del fabricante conforme al anexo DGOyC v5B."
      }
    ]
  },
  "srvDgoycNAS": {
    "id": "srvDgoycNAS",
    "label": "Servidor DGOyC v5B · NAS-01 Almacenamiento",
    "cat": "Servidores DGOyC v5B",
    "rows": [
      {
        "c": "Tipo",
        "d": "Equipo NAS-01 de almacenamiento en red"
      },
      {
        "c": "Función",
        "d": "Almacenamiento compartido, respaldo y resguardo de información institucional."
      },
      {
        "c": "Bahías",
        "d": "Bahías para discos con capacidad de expansión, conforme al anexo DGOyC v5B"
      },
      {
        "c": "Almacenamiento",
        "d": "Arreglos con redundancia (RAID) y discos de clase empresarial/NAS"
      },
      {
        "c": "Red",
        "d": "Interfaces de red Gigabit Ethernet, con agregación de enlaces cuando aplique"
      },
      {
        "c": "Protocolos",
        "d": "Soporte de protocolos de archivos en red (SMB/NFS) y respaldo"
      },
      {
        "c": "Fuente de poder",
        "d": "Fuente de poder redundante o de alta disponibilidad, según configuración del anexo fuente"
      },
      {
        "c": "Formato",
        "d": "Montaje en rack, con rieles incluidos"
      },
      {
        "c": "Garantía y soporte",
        "d": "Garantía y soporte del fabricante conforme al anexo DGOyC v5B."
      }
    ]
  },
  "srvSdiS01": {
    "id": "srvSdiS01",
    "label": "Servidor SDI Cerro del Agua · S-01 Linux",
    "cat": "Servidores SDI",
    "rows": [
      {
        "c": "Tipo",
        "d": "Servidor S-01 con sistema operativo Linux"
      },
      {
        "c": "Función",
        "d": "Servicios institucionales de la Secretaría de Desarrollo Institucional (SDI), sede Cerro del Agua."
      },
      {
        "c": "Procesador",
        "d": "Procesador de clase servidor, conforme al anexo SDI Cerro del Agua."
      },
      {
        "c": "Memoria RAM",
        "d": "Memoria ECC de clase servidor"
      },
      {
        "c": "Almacenamiento",
        "d": "Arreglo de discos con redundancia (RAID)"
      },
      {
        "c": "Red",
        "d": "Interfaces de red Gigabit Ethernet"
      },
      {
        "c": "Fuente de poder",
        "d": "Fuentes de poder redundantes hot-swap"
      },
      {
        "c": "Formato",
        "d": "Montaje en rack, con rieles incluidos"
      },
      {
        "c": "Sistema operativo",
        "d": "Distribución Linux de clase servidor, instalada y configurada"
      },
      {
        "c": "Garantía y soporte",
        "d": "Garantía y soporte del fabricante conforme al anexo fuente."
      }
    ]
  },
  "srvSdiS02": {
    "id": "srvSdiS02",
    "label": "Servidor SDI Cerro del Agua · S-02 Windows",
    "cat": "Servidores SDI",
    "rows": [
      {
        "c": "Tipo",
        "d": "Servidor S-02 con sistema operativo Windows Server"
      },
      {
        "c": "Función",
        "d": "Servicios institucionales de la Secretaría de Desarrollo Institucional (SDI), sede Cerro del Agua."
      },
      {
        "c": "Procesador",
        "d": "Procesador de clase servidor, conforme al anexo SDI Cerro del Agua."
      },
      {
        "c": "Memoria RAM",
        "d": "Memoria ECC de clase servidor"
      },
      {
        "c": "Almacenamiento",
        "d": "Arreglo de discos con redundancia (RAID)"
      },
      {
        "c": "Red",
        "d": "Interfaces de red Gigabit Ethernet"
      },
      {
        "c": "Fuente de poder",
        "d": "Fuentes de poder redundantes hot-swap"
      },
      {
        "c": "Formato",
        "d": "Montaje en rack, con rieles incluidos"
      },
      {
        "c": "Sistema operativo",
        "d": "Microsoft Windows Server con licenciamiento incluido"
      },
      {
        "c": "Garantía y soporte",
        "d": "Garantía y soporte del fabricante conforme al anexo fuente."
      }
    ]
  },
  "proyectorUST": {
    "id": "proyectorUST",
    "label": "Proyector láser UST (tiro ultracorto)",
    "cat": "Sala inmersiva y audiovisual",
    "rows": [
      {
        "c": "Tipo",
        "d": "Proyector láser de tiro ultracorto (UST)"
      },
      {
        "c": "Fuente de luz",
        "d": "Láser, con vida útil prolongada sin reemplazo de lámpara"
      },
      {
        "c": "Resolución",
        "d": "Full HD o superior"
      },
      {
        "c": "Brillo",
        "d": "Brillo apto para proyección en espacios educativos con luz ambiental controlada"
      },
      {
        "c": "Tiro",
        "d": "Tiro ultracorto: imagen de gran formato a corta distancia de la superficie de proyección"
      },
      {
        "c": "Entradas",
        "d": "HDMI y entradas de video/red conforme a la configuración del modelo"
      },
      {
        "c": "Instalación",
        "d": "Montaje e instalación incluidos cuando lo requiera la convocante"
      },
      {
        "c": "Garantía",
        "d": "Garantía del fabricante conforme al documento fuente."
      }
    ]
  },
  "proyectorInmersivo": {
    "id": "proyectorInmersivo",
    "label": "Proyectores láser para sala inmersiva",
    "cat": "Sala inmersiva y audiovisual",
    "rows": [
      {
        "c": "Tipo",
        "d": "Proyector láser para proyección inmersiva multicanal"
      },
      {
        "c": "Fuente de luz",
        "d": "Láser, con vida útil prolongada sin reemplazo de lámpara"
      },
      {
        "c": "Resolución",
        "d": "Alta resolución, uniforme entre todas las unidades del sistema"
      },
      {
        "c": "Brillo",
        "d": "Brillo uniforme entre unidades para mezcla de bordes (edge blending)"
      },
      {
        "c": "Óptica",
        "d": "Lente y tiro adecuados a la geometría de la sala inmersiva, conforme al levantamiento del sitio"
      },
      {
        "c": "Sincronía",
        "d": "Compatibilidad con el media server para proyección sincronizada y mezcla de bordes"
      },
      {
        "c": "Entradas",
        "d": "HDMI / DisplayPort y control por red"
      },
      {
        "c": "Instalación",
        "d": "Montajes, instalación, alineación y calibración del sistema incluidos"
      },
      {
        "c": "Garantía",
        "d": "Garantía del fabricante conforme al documento fuente."
      }
    ]
  },
  "mediaServer": {
    "id": "mediaServer",
    "label": "Media Server profesional",
    "cat": "Sala inmersiva y audiovisual",
    "rows": [
      {
        "c": "Tipo",
        "d": "Servidor de medios (media server) profesional para reproducción y proyección multicanal"
      },
      {
        "c": "Función",
        "d": "Reproducción sincronizada de contenido, mezcla de bordes (edge blending) y corrección geométrica (warping) para sala inmersiva"
      },
      {
        "c": "Salidas de video",
        "d": "Salidas de video múltiples y simultáneas para alimentar todos los proyectores del sistema"
      },
      {
        "c": "Procesamiento",
        "d": "Procesador y tarjeta gráfica profesional de alto desempeño"
      },
      {
        "c": "Almacenamiento",
        "d": "Almacenamiento SSD de alta velocidad y capacidad para la biblioteca de contenidos"
      },
      {
        "c": "Software",
        "d": "Software profesional de reproducción y mapeo de proyección con licenciamiento incluido"
      },
      {
        "c": "Control",
        "d": "Control y programación de contenidos por red"
      },
      {
        "c": "Instalación",
        "d": "Instalación, configuración y puesta en marcha incluidos"
      },
      {
        "c": "Garantía",
        "d": "Garantía del fabricante conforme al documento fuente."
      }
    ]
  },
  "audioDSP": {
    "id": "audioDSP",
    "label": "Sistema de audio DSP con amplificación",
    "cat": "Sala inmersiva y audiovisual",
    "rows": [
      {
        "c": "Tipo",
        "d": "Sistema de audio profesional con procesador digital de señal (DSP) y amplificación"
      },
      {
        "c": "Procesador DSP",
        "d": "Procesador digital de señal con ecualización, retardo y control por zona"
      },
      {
        "c": "Amplificación",
        "d": "Amplificadores de potencia acordes a los altavoces del sistema"
      },
      {
        "c": "Canales",
        "d": "Configuración multicanal para cobertura uniforme de la sala"
      },
      {
        "c": "Control",
        "d": "Control del sistema por red y/o panel, con ajustes preestablecidos de operación"
      },
      {
        "c": "Instalación",
        "d": "Instalación, cableado, calibración acústica y puesta en marcha incluidos"
      },
      {
        "c": "Garantía",
        "d": "Garantía del fabricante conforme al documento fuente."
      }
    ]
  },
  "altavoces": {
    "id": "altavoces",
    "label": "Altavoces profesionales",
    "cat": "Sala inmersiva y audiovisual",
    "rows": [
      {
        "c": "Tipo",
        "d": "Altavoces profesionales para instalación fija"
      },
      {
        "c": "Respuesta",
        "d": "Respuesta en frecuencia y cobertura adecuadas para voz y contenido audiovisual en sala"
      },
      {
        "c": "Potencia",
        "d": "Potencia compatible con la amplificación del sistema de audio"
      },
      {
        "c": "Montaje",
        "d": "Herrajes y montaje en muro o techo incluidos"
      },
      {
        "c": "Instalación",
        "d": "Instalación, cableado y calibración con el sistema DSP incluidos"
      },
      {
        "c": "Garantía",
        "d": "Garantía del fabricante conforme al documento fuente."
      }
    ]
  },
  "monitor27": {
    "id": "monitor27",
    "label": "Monitor de operación 27″ 4K",
    "cat": "Sala inmersiva y audiovisual",
    "rows": [
      {
        "c": "Tipo",
        "d": "Monitor de operación para sala inmersiva / cuarto de control"
      },
      {
        "c": "Pantalla",
        "d": "27″ con resolución 4K UHD (3840 × 2160)"
      },
      {
        "c": "Panel",
        "d": "Panel IPS o equivalente, con reproducción de color apta para monitoreo de contenido"
      },
      {
        "c": "Entradas",
        "d": "HDMI y DisplayPort"
      },
      {
        "c": "Montaje",
        "d": "Base ajustable y compatibilidad con montaje VESA"
      },
      {
        "c": "Garantía",
        "d": "Garantía del fabricante conforme al documento fuente."
      }
    ]
  },
  "escaner3D": {
    "id": "escaner3D",
    "label": "Escáner 3D de objetos",
    "cat": "Creación y captura 3D",
    "rows": [
      {
        "c": "Tipo",
        "d": "Escáner 3D de objetos"
      },
      {
        "c": "Función",
        "d": "Digitalización tridimensional de objetos físicos para generar modelos 3D editables"
      },
      {
        "c": "Precisión",
        "d": "Precisión de escaneo apta para objetos educativos y de prototipado"
      },
      {
        "c": "Software",
        "d": "Software de escaneo y procesamiento de mallas incluido"
      },
      {
        "c": "Formatos de salida",
        "d": "Exportación en formatos estándar de modelado 3D (OBJ, STL o equivalentes)"
      },
      {
        "c": "Conectividad",
        "d": "Conexión USB a equipo de cómputo"
      },
      {
        "c": "Garantía",
        "d": "Garantía del fabricante conforme al documento fuente."
      }
    ]
  },
  "camara360": {
    "id": "camara360",
    "label": "Cámara 360° profesional",
    "cat": "Creación y captura 3D",
    "rows": [
      {
        "c": "Tipo",
        "d": "Cámara fotográfica y de video 360° profesional"
      },
      {
        "c": "Captura",
        "d": "Captura de foto y video esférico en 360° en alta resolución"
      },
      {
        "c": "Software",
        "d": "Software de costura (stitching) y edición incluido o compatible"
      },
      {
        "c": "Conectividad",
        "d": "Wi-Fi / USB para transferencia y control"
      },
      {
        "c": "Accesorios",
        "d": "Accesorios de montaje y transporte conforme al documento fuente"
      },
      {
        "c": "Garantía",
        "d": "Garantía del fabricante conforme al documento fuente."
      }
    ]
  },
  "tabletaGrafica": {
    "id": "tabletaGrafica",
    "label": "Tableta gráfica profesional",
    "cat": "Creación y captura 3D",
    "rows": [
      {
        "c": "Tipo",
        "d": "Tableta gráfica profesional con pantalla (pen display)"
      },
      {
        "c": "Pantalla",
        "d": "Pantalla de alta resolución con reproducción de color apta para ilustración y diseño"
      },
      {
        "c": "Lápiz",
        "d": "Lápiz digital sin batería, sensible a la presión y a la inclinación"
      },
      {
        "c": "Conectividad",
        "d": "USB-C / HDMI, compatible con macOS y Windows"
      },
      {
        "c": "Compatibilidad",
        "d": "Compatible con software profesional de ilustración, diseño y edición"
      },
      {
        "c": "Garantía",
        "d": "Garantía del fabricante conforme al documento fuente."
      }
    ]
  },
  "kitFoto": {
    "id": "kitFoto",
    "label": "Kit de estudio fotográfico con iluminación LED",
    "cat": "Creación y captura 3D",
    "rows": [
      {
        "c": "Tipo",
        "d": "Kit de estudio fotográfico con iluminación LED"
      },
      {
        "c": "Iluminación",
        "d": "Paneles o lámparas LED con temperatura de color e intensidad ajustables, con tripiés"
      },
      {
        "c": "Fondos",
        "d": "Fondos de estudio y estructura de soporte"
      },
      {
        "c": "Accesorios",
        "d": "Modificadores de luz (softboxes o equivalentes) y accesorios de montaje conforme al documento fuente"
      },
      {
        "c": "Uso previsto",
        "d": "Fotografía de producto, retrato y registro de proyectos en estudio"
      },
      {
        "c": "Garantía",
        "d": "Garantía del fabricante conforme al documento fuente."
      }
    ]
  },
  "mondlyVR": {
    "id": "mondlyVR",
    "label": "Software Mondly VR",
    "cat": "Licenciamiento",
    "rows": [
      {
        "c": "Tipo",
        "d": "Licenciamiento del software Mondly VR para aprendizaje de idiomas en realidad virtual"
      },
      {
        "c": "Plataforma",
        "d": "Aplicación de realidad virtual compatible con los visores institucionales"
      },
      {
        "c": "Contenido",
        "d": "Lecciones y práctica conversacional de idiomas en entornos virtuales, conforme al plan contratado"
      },
      {
        "c": "Licenciamiento",
        "d": "Licencias por dispositivo/usuario conforme al plan contratado, con vigencia indicada en la cotización"
      },
      {
        "c": "Activación",
        "d": "Activación de las licencias en los equipos o cuentas institucionales designadas"
      },
      {
        "c": "Soporte",
        "d": "Actualizaciones y soporte conforme a las condiciones del fabricante durante la vigencia"
      }
    ]
  },
  "claudeMax": {
    "id": "claudeMax",
    "label": "Licenciamiento Claude Max",
    "cat": "Licenciamiento",
    "rows": [
      {
        "c": "Tipo",
        "d": "Suscripción Claude Max (Anthropic)"
      },
      {
        "c": "Vigencia",
        "d": "Suscripción prepagada por el período indicado en la cotización"
      },
      {
        "c": "Alcance",
        "d": "Acceso al plan Max de Claude con los límites de uso y funcionalidades del plan vigente del proveedor"
      },
      {
        "c": "Entrega y activación",
        "d": "Activación de la suscripción en la cuenta institucional designada, con evidencia de vigencia"
      },
      {
        "c": "Soporte",
        "d": "Soporte conforme a las condiciones del proveedor durante la vigencia"
      }
    ]
  },
  "gitlabPremium": {
    "id": "gitlabPremium",
    "label": "Licenciamiento GitLab Premium",
    "cat": "Licenciamiento",
    "rows": [
      {
        "c": "Tipo",
        "d": "Suscripción GitLab Premium"
      },
      {
        "c": "Vigencia",
        "d": "Suscripción prepagada por el período indicado en la cotización"
      },
      {
        "c": "Alcance",
        "d": "Funcionalidades del plan Premium de GitLab para gestión de repositorios, CI/CD y colaboración, por usuario"
      },
      {
        "c": "Entrega y activación",
        "d": "Activación de las licencias en la instancia o grupo institucional designado, con evidencia de vigencia"
      },
      {
        "c": "Soporte",
        "d": "Actualizaciones y soporte conforme a las condiciones del fabricante durante la vigencia"
      }
    ]
  }
};

export const TEMPLATE_LIST: TemplateDef[] = Object.values(TEMPLATES);

export const TEMPLATE_CATEGORIES: string[] = Array.from(
  new Set(TEMPLATE_LIST.map((t) => t.cat || 'Otras'))
);

export const EXAMPLES: ExampleDef[] = [
  {
    "id": "fmvz",
    "chipLabel": "FMVZ · Chromebooks",
    "docType": "instructivo",
    "general": {
      "articulo": "la",
      "entidad": "Facultad de Medicina Veterinaria y Zootecnia",
      "proyecto": "Proyecto de equipamiento para la Facultad de Medicina Veterinaria y Zootecnia",
      "tratamiento": "L.C.",
      "nombre": "Enrique López Martínez",
      "cargo": "Secretario Administrativo",
      "genero": "m",
      "plazo": 8,
      "vigencia": 60,
      "direccion": "Universidad Nacional Autónoma de México, Ciudad Universitaria, Av. Universidad #3000, Colonia C.U., Coyoacán, 04510 Ciudad de México, CDMX",
      "correos": "sa@fmvz.unam.mx, cpti_dtdt@pcpuma.unam.mx",
      "fecha": "2026-09-24",
      "titulo": "REQUERIMIENTO DE EQUIPO DE CÓMPUTO PARA LA FACULTAD DE MEDICINA VETERINARIA Y ZOOTECNIA"
    },
    "concepts": [
      {
        "name": "Chromebook",
        "qty": 180,
        "subtitle": "",
        "template": "chromebook",
        "rows": [
          {
            "c": "Tipo",
            "d": "Equipo de cómputo portátil Chromebook 2 en 1, con capacidad de operación en modo portátil y tableta."
          },
          {
            "c": "Procesador",
            "d": "Procesador Intel o MediaTek, de 8 núcleos o superior, compatible con ChromeOS."
          },
          {
            "c": "Memoria RAM",
            "d": "8 GB"
          },
          {
            "c": "Almacenamiento",
            "d": "64 GB, mediante tecnología de almacenamiento compatible con ChromeOS."
          },
          {
            "c": "Gráficos",
            "d": "Gráficos integrados compatibles con ChromeOS."
          },
          {
            "c": "Pantalla",
            "d": "Pantalla de 11.6 pulgadas o superior, resolución HD (1366 × 768) o superior, tecnología IPS o equivalente."
          },
          {
            "c": "Pantalla táctil",
            "d": "Táctil y multitáctil obligatoria, compatible con ChromeOS."
          },
          {
            "c": "Cámara",
            "d": "Cámara frontal 720p o superior, con mecanismo físico o electrónico de privacidad."
          },
          {
            "c": "Audio",
            "d": "Bocinas estéreo integradas y micrófonos integrados para videoconferencias."
          },
          {
            "c": "Conectividad inalámbrica",
            "d": "Wi-Fi 6 (802.11ax) o superior."
          },
          {
            "c": "Bluetooth",
            "d": "Bluetooth 5.1 o superior."
          },
          {
            "c": "Puertos USB-A",
            "d": "2 puertos USB Tipo-A o superior."
          },
          {
            "c": "Puertos USB-C",
            "d": "2 puertos USB Tipo-C o superior, con capacidad de transferencia de datos y carga del equipo."
          },
          {
            "c": "Salida de video",
            "d": "HDMI o salida de video mediante USB-C/DisplayPort, o tecnología equivalente."
          },
          {
            "c": "Conector de audio",
            "d": "Conector combinado de 3.5 mm para audio y micrófono, o tecnología equivalente."
          },
          {
            "c": "Batería",
            "d": "Batería recargable integrada, con capacidad suficiente para proporcionar una autonomía adecuada para la operación educativa y administrativa del equipo."
          },
          {
            "c": "Cargador",
            "d": "Cargador incluido, compatible con el equipo, con entrada 100–240 V CA, 50–60 Hz."
          },
          {
            "c": "Diseño 2 en 1",
            "d": "Bisagra de 360° o tecnología equivalente, que permita utilizar el equipo en modo portátil y tableta."
          },
          {
            "c": "Lápiz digital",
            "d": "Compatibilidad con lápiz digital/stylus, cuando sea requerido por la convocante."
          },
          {
            "c": "Teclado",
            "d": "Teclado integrado, resistente a derrames o con características equivalentes para uso educativo."
          },
          {
            "c": "Touchpad",
            "d": "Touchpad multitáctil integrado."
          },
          {
            "c": "Seguridad física",
            "d": "Ranura de seguridad física o tecnología equivalente."
          },
          {
            "c": "Licenciamiento",
            "d": "ChromeOS Education Upgrade, o licenciamiento equivalente vigente que permita la administración institucional mediante Google Admin Console."
          },
          {
            "c": "Sistema operativo",
            "d": "Google ChromeOS, con soporte vigente de actualizaciones de seguridad y sistema operativo."
          },
          {
            "c": "Registro Google",
            "d": "El proveedor deberá realizar el Zero Touch Enrollment del equipo en el dominio de Google Workspace/Google Admin Console que determine la UNAM."
          },
          {
            "c": "Durabilidad",
            "d": "Cumplimiento con MIL-STD-810H o equivalente/superior."
          },
          {
            "c": "Garantía",
            "d": "Mínimo 1 año de garantía en todos sus componentes."
          }
        ]
      }
    ]
  },
  {
    "id": "fo",
    "chipLabel": "Odontología · iPads",
    "docType": "instructivo",
    "general": {
      "articulo": "la",
      "entidad": "Facultad de Odontología",
      "proyecto": "Proyecto de equipamiento PC Puma de la Facultad de Odontología",
      "tratamiento": "Lic.",
      "nombre": "José Luis Sánchez Varela",
      "cargo": "Secretario Administrativo",
      "genero": "m",
      "plazo": 8,
      "vigencia": 60,
      "direccion": "Circuito Interior s/n, Col. Universidad Nacional Autónoma de México, Coyoacán, C.P. 04510, Ciudad Universitaria, México",
      "correos": "cpti_dtd@pcpuma.unam.mx, aesparza@unam.mx, jessalatorre.f@pcpuma.unam.mx",
      "fecha": "2024-06-02",
      "titulo": "REQUERIMIENTO Y ESPECIFICACIONES TÉCNICAS"
    },
    "concepts": [
      {
        "name": "Equipo de cómputo portátil Tablet - iPad",
        "qty": 195,
        "subtitle": "iPad 11″ - (2025)",
        "template": "ipad",
        "rows": [
          {
            "c": "Tipo",
            "d": "iPad 11″"
          },
          {
            "c": "Procesador",
            "d": "Chip A16"
          },
          {
            "c": "Memoria RAM",
            "d": "6 GB"
          },
          {
            "c": "Almacenamiento",
            "d": "128 GB"
          },
          {
            "c": "Conectividad",
            "d": "Wi-Fi 6E (802.11ax)"
          },
          {
            "c": "Puertos y ranuras",
            "d": "USB-C con soporte Thunderbolt 4"
          },
          {
            "c": "Pantalla",
            "d": "11″ Pantalla Liquid Retina Multi-Touch. Resolución: 2360 × 1540 píxeles mínimo. Colores sRGB, True Tone."
          },
          {
            "c": "Cámara",
            "d": "Gran angular de 12 MP, video 4K. Frontal: 12 MP ultra gran angular."
          },
          {
            "c": "Sistema operativo",
            "d": "iPadOS"
          },
          {
            "c": "Incluido",
            "d": "iPad, cable de carga USB-C (1 m) y adaptador de corriente USB-C de 20 W."
          },
          {
            "c": "Garantía",
            "d": "1 año"
          }
        ]
      }
    ]
  },
  {
    "id": "im",
    "chipLabel": "Matemáticas · Lockers",
    "docType": "instructivo",
    "general": {
      "articulo": "el",
      "entidad": "Instituto de Matemáticas",
      "proyecto": "Proyecto de equipamiento para el Instituto de Matemáticas",
      "tratamiento": "Mtra.",
      "nombre": "Leda Duarte Lagunes",
      "cargo": "Secretaria Administrativa",
      "genero": "f",
      "plazo": 8,
      "vigencia": 60,
      "direccion": "Área de la Investigación Científica, Circuito Exterior, C.U., Coyoacán, 04510 Ciudad de México, CDMX",
      "correos": "cpti_dtdt@pcpuma.unam.mx",
      "fecha": "2026-10-12",
      "titulo": "REQUERIMIENTO DE EQUIPO DE CÓMPUTO PARA EL INSTITUTO DE MATEMÁTICAS"
    },
    "concepts": [
      {
        "name": "Locker para almacenaje, carga y préstamo de 20 laptops, con interfaz de conexión con PC Puma",
        "qty": 1,
        "subtitle": "Contenedor móvil para resguardo y carga de equipos Chromebook",
        "template": "locker",
        "rows": [
          {
            "c": "Tipo",
            "d": "Contenedor tipo locker inteligente para resguardo y carga de equipos de cómputo tipo laptop, con interfaz de autopréstamo conectada al sistema de préstamo institucional."
          },
          {
            "c": "Capacidad",
            "d": "Almacenamiento y carga de 20 (veinte) equipos de cómputo tipo laptop."
          },
          {
            "c": "Dimensiones de ranura para equipo",
            "d": "Altura: 25 cm. Ancho: 2.0 cm. Fondo: 38 cm."
          },
          {
            "c": "Compartimentos",
            "d": "Compartimentos individuales, fijos e independientes, destinados al resguardo y carga de cada equipo."
          },
          {
            "c": "Puertas",
            "d": "Cada compartimento deberá contar con puerta independiente, con apertura y cierre mediante sistema de control electrónico, de acuerdo con la operación del sistema de autopréstamo."
          },
          {
            "c": "Interfaz de autopréstamo",
            "d": "Deberá contar con una interfaz electrónica integrada para permitir al usuario realizar el proceso de préstamo y devolución de equipos de manera autónoma."
          },
          {
            "c": "Escáner / lector QR",
            "d": "Deberá incorporar lector óptico para códigos QR, destinado a la identificación y validación del usuario durante el proceso de préstamo y/o devolución."
          },
          {
            "c": "Pantalla de usuario",
            "d": "Pantalla táctil o interfaz equivalente para mostrar instrucciones, identificación del usuario, disponibilidad de equipos, confirmación del préstamo y mensajes relacionados con la operación del módulo."
          },
          {
            "c": "Sistema de apertura electrónica",
            "d": "Sistema de control electrónico que permita habilitar únicamente el compartimento correspondiente al equipo asignado por el sistema de préstamo."
          },
          {
            "c": "Control de estado",
            "d": "El sistema deberá permitir identificar el estado de cada compartimento/equipo, incluyendo como mínimo: disponible, prestado y en devolución/carga."
          },
          {
            "c": "Ventilación",
            "d": "Mediante orificios distribuidos en el gabinete para favorecer la ventilación de los equipos durante su almacenamiento y carga."
          },
          {
            "c": "Ranuras para almacenamiento y carga",
            "d": "Deberán ser fijas e independientes, con protección plástica o material similar para evitar daños en los equipos."
          },
          {
            "c": "Material",
            "d": "Acero laminado calibre 18 o superior, sin exceder el peso máximo establecido para el gabinete."
          },
          {
            "c": "Pintura",
            "d": "Pintura electrostática color gris."
          },
          {
            "c": "Alimentación eléctrica",
            "d": "Alimentación mediante cable de uso rudo."
          },
          {
            "c": "Interruptor general",
            "d": "Deberá contar con interruptor general ubicado en la parte posterior, con sistema de temporizador para programar la carga de los equipos."
          },
          {
            "c": "Distribución eléctrica",
            "d": "20 tomas de corriente a 110 V independientes, mediante PDU (Power Distribution Unit) de propósito específico. No se aceptarán barras multicontacto de uso doméstico. Deberá soportar la conexión simultánea de 20 equipos de cómputo."
          },
          {
            "c": "Tipo de contacto",
            "d": "NEMA 5-15P."
          },
          {
            "c": "Conectividad",
            "d": "Deberá contar con conectividad de red necesaria para la comunicación entre la interfaz de autopréstamo, el sistema de gestión y el mecanismo de control de los compartimentos."
          },
          {
            "c": "Integración con sistema de préstamo",
            "d": "El módulo deberá permitir la comunicación con el sistema institucional de préstamo, para validar usuarios, asignar equipos, registrar préstamos y devoluciones y controlar la apertura de los compartimentos correspondientes."
          },
          {
            "c": "Seguridad",
            "d": "El acceso a los compartimentos deberá estar controlado electrónicamente y vinculado al proceso de autenticación/validación realizado en la interfaz de autopréstamo."
          },
          {
            "c": "Garantía",
            "d": "1 (un) año en todas sus partes."
          }
        ]
      }
    ]
  },
  {
    "id": "scalefusion",
    "chipLabel": "Matemáticas · Scalefusion",
    "docType": "instructivo",
    "general": {
      "articulo": "el",
      "entidad": "Instituto de Matemáticas",
      "proyecto": "Proyecto de equipamiento para el Instituto de Matemáticas",
      "tratamiento": "Mtra.",
      "nombre": "Leda Duarte Lagunes",
      "cargo": "Secretaria Administrativa",
      "genero": "f",
      "plazo": 8,
      "vigencia": 60,
      "direccion": "Área de la Investigación Científica, Circuito Exterior, C.U., Coyoacán, 04510 Ciudad de México, CDMX",
      "correos": "cpti_dtdt@pcpuma.unam.mx",
      "fecha": "2026-10-12",
      "titulo": "REQUERIMIENTO DE EQUIPO DE CÓMPUTO PARA EL INSTITUTO DE MATEMÁTICAS"
    },
    "concepts": [
      {
        "name": "Licenciamiento de la plataforma Scalefusion Enterprise",
        "qty": 57,
        "subtitle": "Licenciamiento Scalefusion Enterprise",
        "template": "scalefusion",
        "rows": [
          {
            "c": "Suscripción",
            "d": "Licencias originales de Scalefusion Enterprise, con licenciamiento por dispositivo."
          },
          {
            "c": "Vigencia",
            "d": "Suscripción prepagada por 5 años (60 meses continuos), incluyendo actualizaciones y soporte técnico conforme a las condiciones del fabricante."
          },
          {
            "c": "Administración de dispositivos",
            "d": "Administración centralizada de dispositivos compatibles, configuración de políticas institucionales, restricciones de uso y gestión de aplicaciones."
          },
          {
            "c": "Seguridad y control",
            "d": "Aplicación de políticas de seguridad, modo quiosco, control remoto y automatización, conforme a las funcionalidades del plan Enterprise."
          },
          {
            "c": "Inventario y reportes",
            "d": "Gestión del inventario, supervisión del estado de los dispositivos y generación de reportes administrativos."
          },
          {
            "c": "Entrega y activación",
            "d": "Activación de las licencias contratadas en la cuenta institucional designada, con evidencia de vigencia y funcionalidades contratadas."
          },
          {
            "c": "Geofencing (Geocercas)",
            "d": "Deberá permitir la delimitación de zonas geográficas virtuales, el monitoreo de ubicación de los dispositivos compatibles y la generación de alertas al entrar o salir de las áreas definidas, conforme a las funcionalidades del plan Scalefusion Enterprise."
          }
        ]
      }
    ]
  },
  {
    "id": "jamf",
    "chipLabel": "Química · Jamf",
    "docType": "instructivo",
    "general": {
      "articulo": "la",
      "entidad": "Facultad de Química",
      "proyecto": "Proyecto de equipamiento para la Facultad de Química",
      "tratamiento": "QFB",
      "nombre": "Raúl Garza Velasco",
      "cargo": "Secretario Administrativo",
      "genero": "m",
      "plazo": 8,
      "vigencia": 60,
      "direccion": "Cto. Escolar S/N, C.U., Coyoacán, 04510 Ciudad de México, CDMX",
      "correos": "cpti_dtdt@pcpuma.unam.mx",
      "fecha": "2026-06-01",
      "titulo": "REQUERIMIENTO DE EQUIPO DE CÓMPUTO PARA LA FACULTAD DE QUÍMICA"
    },
    "concepts": [
      {
        "name": "Licencias MDM JAMF",
        "qty": 30,
        "subtitle": "",
        "template": "jamf",
        "rows": [
          {
            "c": "Suscripción",
            "d": "Licencia original Jamf (Jamf Pro o Jamf School) en modalidad de suscripción comercial/educativa por dispositivo."
          },
          {
            "c": "Vigencia",
            "d": "Licenciamiento prepagado por un período obligatorio de 5 años (60 meses de suscripción ininterrumpida), con acceso garantizado a todas las actualizaciones del sistema."
          },
          {
            "c": "Integración",
            "d": "Soporte completo con Apple School Manager (ABM) para enrolamiento automatizado en masa sin contacto (Zero-Touch Deployment)."
          },
          {
            "c": "Alcance",
            "d": "Gestión e inventario de hardware/software y enrolamiento automatizado en volumen (DEP/VPP) de los dispositivos institucionales."
          }
        ]
      }
    ]
  },
  {
    "id": "anexo",
    "chipLabel": "Enfermería · Anexo técnico",
    "docType": "anexo",
    "general": {
      "articulo": "la",
      "entidad": "Facultad de Enfermería y Obstetricia",
      "anexoTitulo": "Anexo 1. Equipamiento",
      "antecedentes": "En el marco del proyecto PC Puma, orientado a potenciar el acceso a la tecnología en la Universidad Nacional Autónoma de México (UNAM), se ha identificado la necesidad de ampliar el programa de préstamo de equipos de cómputo móvil en la Facultad de Enfermería y Obstetricia. Este programa tiene como objetivo facilitar a estudiantes y académicos el acceso a herramientas tecnológicas, esenciales para el desarrollo de sus actividades académicas y de investigación.",
      "descripcion": "Este proyecto de ampliación de equipamiento contempla la adquisición de equipos de cómputo portátiles Chromebooks y Laptops. En este anexo técnico se detallarán las especificaciones técnicas de estos equipos, todo ello con el objetivo de garantizar la máxima efectividad del programa y su alineación con los objetivos de mejora continua en la calidad educativa e investigación de vanguardia en la Facultad de Enfermería y Obstetricia.",
      "estimacion": ""
    },
    "concepts": [
      {
        "name": "Equipo de cómputo portátil Chromebook Plus",
        "qty": 50,
        "subtitle": "Chromebook Plus - PC Puma EC-02(2025)",
        "referencia": "Referencia: PC Puma-EC-02 (2025)",
        "group": "Equipo de cómputo",
        "template": "chromebookPlus",
        "rows": [
          {
            "c": "Tipo",
            "d": "Equipo de cómputo portátil Chromebook Plus"
          },
          {
            "c": "Procesador",
            "d": "Intel Core i3 de 12a generación o superior, o AMD Ryzen 3 serie 5000 o superior."
          },
          {
            "c": "Memoria RAM",
            "d": "8 GB o superior"
          },
          {
            "c": "Gráficos",
            "d": "Incorporado"
          },
          {
            "c": "Almacenamiento",
            "d": "Interno: 128 GB o superior"
          },
          {
            "c": "Conectividad",
            "d": "Inalámbrica Wi-Fi 6 como mínimo"
          },
          {
            "c": "Cámara",
            "d": "720p o superior"
          },
          {
            "c": "Pantalla",
            "d": "Full HD de 14″ o superior"
          },
          {
            "c": "Tarjeta madre",
            "d": "Propietaria del fabricante del equipo"
          },
          {
            "c": "BIOS",
            "d": "Propietario del fabricante del equipo"
          },
          {
            "c": "Puertos",
            "d": "Puerto USB Tipo-A: mínimo 1 (uno). Puerto USB Tipo-C: mínimo 1 (uno). HDMI: 1 (uno)."
          },
          {
            "c": "Alimentación eléctrica",
            "d": "Eliminador o cargador incluido. Conector eléctrico: estándar americano 100–240 Volts."
          },
          {
            "c": "Registro Google",
            "d": "Agregar el Zero Touch Enrollment al dominio especificado."
          },
          {
            "c": "Sistema operativo",
            "d": "Google Chrome OS, versión 129 o superior. Idioma: multilenguaje. Licencia precargada: Google Chrome Education Upgrade (perpetua)."
          },
          {
            "c": "Garantía",
            "d": "1 año de garantía en todos los componentes. El proveedor seleccionado se encargará de gestionar el servicio de garantía durante el período especificado."
          }
        ]
      },
      {
        "name": "Equipo de cómputo portátil Laptops regular",
        "qty": 60,
        "subtitle": "Laptop 1 - PC Puma-EC-05(2025)",
        "referencia": "Referencia: PC Puma-EC-05 (2025)",
        "group": "Equipo de cómputo",
        "template": "laptop",
        "rows": [
          {
            "c": "Tipo",
            "d": "Equipo de cómputo portátil tipo Laptop"
          },
          {
            "c": "Arquitectura",
            "d": "x86 de 64 bits"
          },
          {
            "c": "Procesador",
            "d": "Intel Core i5 de 12va generación o superior o AMD Ryzen 5 o superior."
          },
          {
            "c": "Tarjeta madre",
            "d": "Propietaria del fabricante del equipo"
          },
          {
            "c": "BIOS",
            "d": "Propietario del fabricante del equipo"
          },
          {
            "c": "Gráficos",
            "d": "Integrados"
          },
          {
            "c": "Memoria RAM",
            "d": "8 GB o superior"
          },
          {
            "c": "Almacenamiento",
            "d": "SSD 512 GB o superior"
          },
          {
            "c": "Audio y micrófono",
            "d": "Número de altavoces incorporados: 2. Micrófono incorporado."
          },
          {
            "c": "Conectividad",
            "d": "Wi-Fi 6E (802.11ax). Bluetooth integrado."
          },
          {
            "c": "Puertos y ranuras",
            "d": "Puerto USB Tipo-A: mínimo 2 (dos). Puerto USB Tipo-C: mínimo 1 (uno). HDMI: 1 (uno). Puerto combinado de audio y micrófono: 1 (uno)."
          },
          {
            "c": "Teclado",
            "d": "Idioma: español. Dispositivo apuntador: Touchpad."
          },
          {
            "c": "Pantalla",
            "d": "Dimensiones: 14″ o superior. Resolución mínima: 1920 × 1080 píxeles."
          },
          {
            "c": "Cámara",
            "d": "Frontal Full HD, 720p o superior"
          },
          {
            "c": "Sistema operativo",
            "d": "Microsoft Windows 11. Arquitectura: 64 bits. Idioma: multilenguaje."
          },
          {
            "c": "Alimentación eléctrica",
            "d": "Adaptador AC incluido 100–240 V"
          },
          {
            "c": "Garantía",
            "d": "1 año de garantía en todos los componentes. El proveedor seleccionado se encargará de gestionar el servicio de garantía durante el período especificado."
          }
        ]
      },
      {
        "name": "Contenedores de almacenamiento y carga para equipo de cómputo móvil",
        "qty": 3,
        "subtitle": "Contenedor almacenamiento y carga de dispositivos",
        "referencia": "",
        "group": "Almacenamiento y accesorios",
        "template": "carrito",
        "rows": [
          {
            "c": "Tipo",
            "d": "Contenedor móvil tipo carrito para resguardo y carga de equipos de cómputo móvil"
          },
          {
            "c": "Capacidad",
            "d": "Almacenamiento y carga de 30 (treinta) equipos de cómputo tipo laptop de 14 a 15.6″"
          },
          {
            "c": "Dimensiones",
            "d": "Dimensiones mínimas de ranura para equipo: Altura: 25.5 cm. Ancho: 2.5 cm. Fondo: 38 cm. Espacio de almacenamiento y organización de 30 cargadores."
          },
          {
            "c": "Composición física",
            "d": "Puertas: máximo dos frontales. Ruedas: cuatro de uso rudo (dos fijas y dos giratorias), incluir sistema de freno. Ventilación: mediante orificios distribuidos en el gabinete. Seguridad: cerradura con llave y al menos una copia. Ranuras para almacenamiento y carga de equipo: fijas e independientes, con protección plástica o similar para evitar daños en los equipos."
          },
          {
            "c": "Material",
            "d": "Acero laminado calibre 18 o superior, sin exceder el peso máximo. Pintura electrostática color gris."
          },
          {
            "c": "Alimentación y distribución eléctrica",
            "d": "Alimentación: con cable de uso rudo. Interruptor general: debe contar con uno en la parte posterior, con sistema de temporizador para programar la carga. Distribución: 30 tomas de corriente a 110 V independientes mediante PDU (Power Distribution Unit) de propósito específico. NO se aceptarán barras multicontacto de uso doméstico. Debe soportar la conexión simultánea de 30 equipos de cómputo. Tipo de contacto: NEMA 5-15P."
          },
          {
            "c": "Garantía",
            "d": "Un año en todas sus partes"
          }
        ]
      },
      {
        "name": "Locker de Autopréstamo",
        "qty": 1,
        "subtitle": "Locker autopréstamo",
        "referencia": "",
        "group": "Almacenamiento y accesorios",
        "template": "locker",
        "rows": [
          {
            "c": "Tipo",
            "d": "Contenedor tipo locker inteligente para resguardo y carga de equipos de cómputo tipo laptop, con interfaz de autopréstamo conectada al sistema de préstamo institucional."
          },
          {
            "c": "Capacidad",
            "d": "Almacenamiento y carga de 20 (veinte) equipos de cómputo tipo laptop."
          },
          {
            "c": "Dimensiones de ranura para equipo",
            "d": "Altura: 25 cm. Ancho: 2.0 cm. Fondo: 38 cm."
          },
          {
            "c": "Compartimentos",
            "d": "Compartimentos individuales, fijos e independientes, destinados al resguardo y carga de cada equipo."
          },
          {
            "c": "Puertas",
            "d": "Cada compartimento deberá contar con puerta independiente, con apertura y cierre mediante sistema de control electrónico, de acuerdo con la operación del sistema de autopréstamo."
          },
          {
            "c": "Interfaz de autopréstamo",
            "d": "Deberá contar con una interfaz electrónica integrada para permitir al usuario realizar el proceso de préstamo y devolución de equipos de manera autónoma."
          },
          {
            "c": "Escáner / lector QR",
            "d": "Deberá incorporar lector óptico para códigos QR, destinado a la identificación y validación del usuario durante el proceso de préstamo y/o devolución."
          },
          {
            "c": "Pantalla de usuario",
            "d": "Pantalla táctil o interfaz equivalente para mostrar instrucciones, identificación del usuario, disponibilidad de equipos, confirmación del préstamo y mensajes relacionados con la operación del módulo."
          },
          {
            "c": "Sistema de apertura electrónica",
            "d": "Sistema de control electrónico que permita habilitar únicamente el compartimento correspondiente al equipo asignado por el sistema de préstamo."
          },
          {
            "c": "Control de estado",
            "d": "El sistema deberá permitir identificar el estado de cada compartimento/equipo, incluyendo como mínimo: disponible, prestado y en devolución/carga."
          },
          {
            "c": "Ventilación",
            "d": "Mediante orificios distribuidos en el gabinete para favorecer la ventilación de los equipos durante su almacenamiento y carga."
          },
          {
            "c": "Ranuras para almacenamiento y carga",
            "d": "Deberán ser fijas e independientes, con protección plástica o material similar para evitar daños en los equipos."
          },
          {
            "c": "Material",
            "d": "Acero laminado calibre 18 o superior, sin exceder el peso máximo establecido para el gabinete."
          },
          {
            "c": "Pintura",
            "d": "Pintura electrostática color gris."
          },
          {
            "c": "Alimentación eléctrica",
            "d": "Alimentación mediante cable de uso rudo."
          },
          {
            "c": "Interruptor general",
            "d": "Deberá contar con interruptor general ubicado en la parte posterior, con sistema de temporizador para programar la carga de los equipos."
          },
          {
            "c": "Distribución eléctrica",
            "d": "20 tomas de corriente a 110 V independientes, mediante PDU (Power Distribution Unit) de propósito específico. No se aceptarán barras multicontacto de uso doméstico. Deberá soportar la conexión simultánea de 20 equipos de cómputo."
          },
          {
            "c": "Tipo de contacto",
            "d": "NEMA 5-15P."
          },
          {
            "c": "Conectividad",
            "d": "Deberá contar con conectividad de red necesaria para la comunicación entre la interfaz de autopréstamo, el sistema de gestión y el mecanismo de control de los compartimentos."
          },
          {
            "c": "Integración con sistema de préstamo",
            "d": "El módulo deberá permitir la comunicación con el sistema institucional de préstamo, para validar usuarios, asignar equipos, registrar préstamos y devoluciones y controlar la apertura de los compartimentos correspondientes."
          },
          {
            "c": "Seguridad",
            "d": "El acceso a los compartimentos deberá estar controlado electrónicamente y vinculado al proceso de autenticación/validación realizado en la interfaz de autopréstamo."
          },
          {
            "c": "Garantía",
            "d": "1 (un) año en todas sus partes."
          }
        ]
      },
      {
        "name": "Cámara para locker de autopréstamo",
        "qty": 1,
        "subtitle": "Meraki 360 degree MV32 Mini Dome Camera",
        "referencia": "",
        "group": "Almacenamiento y accesorios",
        "template": "camara",
        "rows": [
          {
            "c": "Tipo",
            "d": "Cámara fisheye de 360°"
          },
          {
            "c": "Capacidad de almacenamiento",
            "d": "256 GB"
          },
          {
            "c": "Resolución",
            "d": "Sensor de 8.4 MP, 2058 × 2058 píxeles"
          },
          {
            "c": "Conectividad",
            "d": "Wi-Fi 802.11ac. Ethernet Gigabit (GbE) con alimentación a través de Ethernet (PoE)."
          },
          {
            "c": "Audio",
            "d": "Micrófono integrado"
          },
          {
            "c": "Almacenamiento de video continuo",
            "d": "Hasta 20 días 24/7"
          },
          {
            "c": "Alimentación eléctrica",
            "d": "12.95 W máximo vía 802.3af"
          },
          {
            "c": "Garantía",
            "d": "5 años de garantía en hardware"
          }
        ]
      },
      {
        "name": "Licenciamiento cámara locker de autopréstamo",
        "qty": 1,
        "subtitle": "LIC-MV-XYR: Meraki MV Enterprise License",
        "referencia": "",
        "group": "Almacenamiento y accesorios",
        "template": "licMV",
        "rows": [
          {
            "c": "Tipo",
            "d": "Licencia de administración para Meraki 360 degree MV32 Mini Dome Camera"
          },
          {
            "c": "Periodo de suscripción",
            "d": "5 (cinco) años"
          },
          {
            "c": "Plataforma",
            "d": "Meraki"
          },
          {
            "c": "Servicios",
            "d": "Soporte. Tablero de administración y monitoreo. Actualizaciones incluidas. Herramientas de diagnóstico."
          }
        ]
      },
      {
        "name": "Licenciamiento administración de dispositivos móviles MDM Meraki System Manager 5yr",
        "qty": 60,
        "subtitle": "Meraki System Manager 5yr",
        "referencia": "",
        "group": "Accesorios equipo de cómputo",
        "template": "merakiSM",
        "rows": [
          {
            "c": "Tipo",
            "d": "Licencia de administración MDM"
          },
          {
            "c": "Periodo de suscripción",
            "d": "5 (cinco) años"
          },
          {
            "c": "Plataforma",
            "d": "Meraki"
          },
          {
            "c": "Servicios",
            "d": "Soporte. Tablero de administración y monitoreo. Actualizaciones incluidas. Herramientas de diagnóstico."
          }
        ]
      },
      {
        "name": "Paquete de etiquetas de identificación",
        "qty": 1,
        "subtitle": "Etiquetas de Identificación",
        "referencia": "",
        "group": "Accesorios equipo de cómputo",
        "template": "etiquetas",
        "rows": [
          {
            "c": "Tipo",
            "d": "Paquete de identificación de dispositivos"
          },
          {
            "c": "Tipo de identificación",
            "d": "Etiqueta"
          },
          {
            "c": "Material",
            "d": "3M - Floor Graphic, impresión en alta resolución floorgraphic"
          },
          {
            "c": "Diseño",
            "d": "Distintos diseños, incluir recorte de contorno"
          }
        ]
      }
    ]
  },
  {
    "id": "dgoyc",
    "chipLabel": "DGOyC v5B · Servidores",
    "docType": "anexo",
    "general": {
      "articulo": "la",
      "entidad": "Dirección General de Obras y Conservación",
      "anexoTitulo": "Anexo técnico DGOyC v5B · Servidores",
      "antecedentes": "En el marco de la renovación de la infraestructura de servidores de la Dirección General de Obras y Conservación (DGOyC), se requiere la adquisición de servidores y almacenamiento conforme a la versión 5B del anexo técnico.",
      "descripcion": "El presente anexo contempla los servidores S-01 (controlador de dominio), S-02 (página web), S-03 (virtualizador), S-04 (base de datos) y el equipo de almacenamiento NAS-01, con plazo máximo de entrega de 16 semanas.",
      "estimacion": "",
      "apendiceA": "Componentes y servicios opcionales que el proveedor podrá cotizar por separado, conforme al Apéndice A del anexo DGOyC v5B.",
      "apendiceB": "La propuesta económica deberá presentarse conforme al formato del Apéndice B del anexo DGOyC v5B."
    },
    "concepts": [
      {
        "name": "Servidor S-01 · Controlador de dominio",
        "qty": 1,
        "subtitle": "S-01 Controlador de dominio",
        "referencia": "Referencia: DGOyC v5B S-01",
        "group": "Equipo de cómputo",
        "template": "srvDgoycS01",
        "rows": [
          {
            "c": "Tipo",
            "d": "Servidor S-01 para controlador de dominio"
          },
          {
            "c": "Función",
            "d": "Servicios de directorio, autenticación de usuarios y políticas de dominio para la red institucional."
          },
          {
            "c": "Procesador",
            "d": "Procesador de clase servidor, conforme a la configuración requerida en el anexo DGOyC v5B."
          },
          {
            "c": "Memoria RAM",
            "d": "Memoria ECC de clase servidor"
          },
          {
            "c": "Almacenamiento",
            "d": "Arreglo de discos con redundancia (RAID) para sistema y datos"
          },
          {
            "c": "Red",
            "d": "Interfaces de red Gigabit Ethernet redundantes"
          },
          {
            "c": "Fuente de poder",
            "d": "Fuentes de poder redundantes hot-swap"
          },
          {
            "c": "Formato",
            "d": "Montaje en rack, con rieles incluidos"
          },
          {
            "c": "Sistema operativo",
            "d": "Sistema operativo de servidor con licenciamiento incluido, según el anexo fuente."
          },
          {
            "c": "Garantía y soporte",
            "d": "Garantía y soporte del fabricante conforme al anexo DGOyC v5B."
          }
        ]
      },
      {
        "name": "Servidor S-02 · Página web",
        "qty": 1,
        "subtitle": "S-02 Página web",
        "referencia": "Referencia: DGOyC v5B S-02",
        "group": "Equipo de cómputo",
        "template": "srvDgoycS02",
        "rows": [
          {
            "c": "Tipo",
            "d": "Servidor S-02 para página web"
          },
          {
            "c": "Función",
            "d": "Alojamiento del sitio y servicios web institucionales."
          },
          {
            "c": "Procesador",
            "d": "Procesador de clase servidor, conforme a la configuración requerida en el anexo DGOyC v5B."
          },
          {
            "c": "Memoria RAM",
            "d": "Memoria ECC de clase servidor"
          },
          {
            "c": "Almacenamiento",
            "d": "Arreglo de discos con redundancia (RAID) para sistema y datos"
          },
          {
            "c": "Red",
            "d": "Interfaces de red Gigabit Ethernet redundantes"
          },
          {
            "c": "Fuente de poder",
            "d": "Fuentes de poder redundantes hot-swap"
          },
          {
            "c": "Formato",
            "d": "Montaje en rack, con rieles incluidos"
          },
          {
            "c": "Sistema operativo",
            "d": "Sistema operativo de servidor con licenciamiento incluido, según el anexo fuente."
          },
          {
            "c": "Garantía y soporte",
            "d": "Garantía y soporte del fabricante conforme al anexo DGOyC v5B."
          }
        ]
      },
      {
        "name": "Servidor S-03 · Virtualizador",
        "qty": 1,
        "subtitle": "S-03 Virtualizador",
        "referencia": "Referencia: DGOyC v5B S-03",
        "group": "Equipo de cómputo",
        "template": "srvDgoycS03",
        "rows": [
          {
            "c": "Tipo",
            "d": "Servidor S-03 virtualizador (hipervisor)"
          },
          {
            "c": "Función",
            "d": "Consolidación y operación de máquinas virtuales de los servicios institucionales."
          },
          {
            "c": "Procesador",
            "d": "Procesadores de clase servidor con soporte de virtualización por hardware, conforme al anexo DGOyC v5B."
          },
          {
            "c": "Memoria RAM",
            "d": "Memoria ECC de alta capacidad para operación simultánea de máquinas virtuales"
          },
          {
            "c": "Almacenamiento",
            "d": "Arreglo de discos con redundancia (RAID) y capacidad para imágenes y máquinas virtuales"
          },
          {
            "c": "Red",
            "d": "Interfaces de red Gigabit Ethernet redundantes"
          },
          {
            "c": "Fuente de poder",
            "d": "Fuentes de poder redundantes hot-swap"
          },
          {
            "c": "Formato",
            "d": "Montaje en rack, con rieles incluidos"
          },
          {
            "c": "Virtualización",
            "d": "Hipervisor con licenciamiento incluido, según el anexo fuente."
          },
          {
            "c": "Garantía y soporte",
            "d": "Garantía y soporte del fabricante conforme al anexo DGOyC v5B."
          }
        ]
      },
      {
        "name": "Servidor S-04 · Base de datos",
        "qty": 1,
        "subtitle": "S-04 Base de datos",
        "referencia": "Referencia: DGOyC v5B S-04",
        "group": "Equipo de cómputo",
        "template": "srvDgoycS04",
        "rows": [
          {
            "c": "Tipo",
            "d": "Servidor S-04 para base de datos"
          },
          {
            "c": "Función",
            "d": "Operación del motor de base de datos y servicios de datos institucionales."
          },
          {
            "c": "Procesador",
            "d": "Procesador de clase servidor, conforme a la configuración requerida en el anexo DGOyC v5B."
          },
          {
            "c": "Memoria RAM",
            "d": "Memoria ECC de clase servidor"
          },
          {
            "c": "Almacenamiento",
            "d": "Arreglo de discos de alto desempeño con redundancia (RAID) para datos y bitácoras"
          },
          {
            "c": "Red",
            "d": "Interfaces de red Gigabit Ethernet redundantes"
          },
          {
            "c": "Fuente de poder",
            "d": "Fuentes de poder redundantes hot-swap"
          },
          {
            "c": "Formato",
            "d": "Montaje en rack, con rieles incluidos"
          },
          {
            "c": "Sistema operativo",
            "d": "Sistema operativo de servidor con licenciamiento incluido, según el anexo fuente."
          },
          {
            "c": "Garantía y soporte",
            "d": "Garantía y soporte del fabricante conforme al anexo DGOyC v5B."
          }
        ]
      },
      {
        "name": "Almacenamiento NAS-01",
        "qty": 1,
        "subtitle": "NAS-01",
        "referencia": "Referencia: DGOyC v5B NAS-01",
        "group": "Almacenamiento y accesorios",
        "template": "srvDgoycNAS",
        "rows": [
          {
            "c": "Tipo",
            "d": "Equipo NAS-01 de almacenamiento en red"
          },
          {
            "c": "Función",
            "d": "Almacenamiento compartido, respaldo y resguardo de información institucional."
          },
          {
            "c": "Bahías",
            "d": "Bahías para discos con capacidad de expansión, conforme al anexo DGOyC v5B"
          },
          {
            "c": "Almacenamiento",
            "d": "Arreglos con redundancia (RAID) y discos de clase empresarial/NAS"
          },
          {
            "c": "Red",
            "d": "Interfaces de red Gigabit Ethernet, con agregación de enlaces cuando aplique"
          },
          {
            "c": "Protocolos",
            "d": "Soporte de protocolos de archivos en red (SMB/NFS) y respaldo"
          },
          {
            "c": "Fuente de poder",
            "d": "Fuente de poder redundante o de alta disponibilidad, según configuración del anexo fuente"
          },
          {
            "c": "Formato",
            "d": "Montaje en rack, con rieles incluidos"
          },
          {
            "c": "Garantía y soporte",
            "d": "Garantía y soporte del fabricante conforme al anexo DGOyC v5B."
          }
        ]
      }
    ]
  },
  {
    "id": "sdi",
    "chipLabel": "SDI Cerro del Agua · Servidores",
    "docType": "anexo",
    "general": {
      "articulo": "la",
      "entidad": "Secretaría de Desarrollo Institucional",
      "anexoTitulo": "Anexo técnico SDI Cerro del Agua · Servidores",
      "antecedentes": "En el marco del fortalecimiento de la infraestructura de servidores de la Secretaría de Desarrollo Institucional (SDI), sede Cerro del Agua, se requiere la adquisición de servidores conforme al anexo técnico correspondiente.",
      "descripcion": "El presente anexo contempla el servidor S-01 con sistema operativo Linux y el servidor S-02 con sistema operativo Windows Server.",
      "estimacion": "",
      "apendiceA": "",
      "apendiceB": ""
    },
    "concepts": [
      {
        "name": "Servidor S-01 · Linux",
        "qty": 1,
        "subtitle": "S-01 Linux",
        "referencia": "Referencia: SDI Cerro del Agua S-01",
        "group": "Equipo de cómputo",
        "template": "srvSdiS01",
        "rows": [
          {
            "c": "Tipo",
            "d": "Servidor S-01 con sistema operativo Linux"
          },
          {
            "c": "Función",
            "d": "Servicios institucionales de la Secretaría de Desarrollo Institucional (SDI), sede Cerro del Agua."
          },
          {
            "c": "Procesador",
            "d": "Procesador de clase servidor, conforme al anexo SDI Cerro del Agua."
          },
          {
            "c": "Memoria RAM",
            "d": "Memoria ECC de clase servidor"
          },
          {
            "c": "Almacenamiento",
            "d": "Arreglo de discos con redundancia (RAID)"
          },
          {
            "c": "Red",
            "d": "Interfaces de red Gigabit Ethernet"
          },
          {
            "c": "Fuente de poder",
            "d": "Fuentes de poder redundantes hot-swap"
          },
          {
            "c": "Formato",
            "d": "Montaje en rack, con rieles incluidos"
          },
          {
            "c": "Sistema operativo",
            "d": "Distribución Linux de clase servidor, instalada y configurada"
          },
          {
            "c": "Garantía y soporte",
            "d": "Garantía y soporte del fabricante conforme al anexo fuente."
          }
        ]
      },
      {
        "name": "Servidor S-02 · Windows",
        "qty": 1,
        "subtitle": "S-02 Windows",
        "referencia": "Referencia: SDI Cerro del Agua S-02",
        "group": "Equipo de cómputo",
        "template": "srvSdiS02",
        "rows": [
          {
            "c": "Tipo",
            "d": "Servidor S-02 con sistema operativo Windows Server"
          },
          {
            "c": "Función",
            "d": "Servicios institucionales de la Secretaría de Desarrollo Institucional (SDI), sede Cerro del Agua."
          },
          {
            "c": "Procesador",
            "d": "Procesador de clase servidor, conforme al anexo SDI Cerro del Agua."
          },
          {
            "c": "Memoria RAM",
            "d": "Memoria ECC de clase servidor"
          },
          {
            "c": "Almacenamiento",
            "d": "Arreglo de discos con redundancia (RAID)"
          },
          {
            "c": "Red",
            "d": "Interfaces de red Gigabit Ethernet"
          },
          {
            "c": "Fuente de poder",
            "d": "Fuentes de poder redundantes hot-swap"
          },
          {
            "c": "Formato",
            "d": "Montaje en rack, con rieles incluidos"
          },
          {
            "c": "Sistema operativo",
            "d": "Microsoft Windows Server con licenciamiento incluido"
          },
          {
            "c": "Garantía y soporte",
            "d": "Garantía y soporte del fabricante conforme al anexo fuente."
          }
        ]
      }
    ]
  }
];

export const EXAMPLES_MAP: Record<string, ExampleDef> = Object.fromEntries(
  EXAMPLES.map((ex) => [ex.id, ex])
);
