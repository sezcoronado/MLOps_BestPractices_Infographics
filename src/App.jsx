import React from 'react';
import { Code, Database, GitBranch, Layers, Users, CheckCircle, AlertTriangle, TrendingUp, Package, FileCode, BarChart3, RefreshCw } from 'lucide-react';

function App() {
  const projectStructure = `proyecto-ml/
├── data/
│   ├── raw/          # Datos originales
│   ├── processed/    # Datos procesados
│   └── interim/      # Datos intermedios
├── notebooks/        # Jupyter notebooks exploratorios
├── src/
│   ├── data/        # Scripts de procesamiento
│   ├── features/    # Feature engineering
│   ├── models/      # Entrenamiento y predicción
│   └── visualization/ # Gráficos
├── models/          # Modelos entrenados
├── reports/         # Reportes y análisis
└── requirements.txt # Dependencias`;

  const roles = [
    { role: 'Data Scientist', task: 'Experimentación y validación', color: 'bg-blue-100 border-blue-400' },
    { role: 'ML Engineer', task: 'Implementación y escalabilidad', color: 'bg-purple-100 border-purple-400' },
    { role: 'Data Engineer', task: 'Pipelines de datos', color: 'bg-green-100 border-green-400' },
    { role: 'Software Engineer', task: 'Desarrollo y arquitectura de software', color: 'bg-orange-100 border-orange-400' },
    { role: 'DevOps', task: 'Infraestructura y deployment', color: 'bg-red-100 border-red-400' },
    { role: 'Product Manager', task: 'Requisitos de negocio', color: 'bg-yellow-100 border-yellow-400' }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 min-h-screen">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        
        {/* Header */}
        <div className="text-center mb-8 border-b-4 border-indigo-600 pb-6">
          <h1 className="text-5xl font-bold text-indigo-900 mb-3">
            Buenas Prácticas en Machine Learning
          </h1>
          <p className="text-xl text-gray-600 italic">
            Del Caos a la Excelencia: Reproducibilidad y Versionamiento
          </p>
        </div>

        {/* Estadística Impactante */}
        <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8 rounded-lg">
          <div className="flex items-center gap-4">
            <AlertTriangle className="text-red-600" size={48} />
            <div>
              <p className="text-2xl font-bold text-red-800">87% de proyectos ML nunca llegan a producción</p>
              <p className="text-gray-700 mt-2">La falta de buenas prácticas es la causa principal del fracaso</p>
            </div>
          </div>
        </div>

        {/* Sección 1: POO en ML */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Code className="text-indigo-600" size={36} />
            <h2 className="text-3xl font-bold text-indigo-900">1. Programación Orientada a Objetos</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-5 rounded-lg border-l-4 border-blue-500">
              <h3 className="font-bold text-blue-900 mb-2 text-lg">🔒 Encapsulación</h3>
              <p className="text-gray-700">Clases para pipelines y transformadores reutilizables</p>
            </div>
            <div className="bg-purple-50 p-5 rounded-lg border-l-4 border-purple-500">
              <h3 className="font-bold text-purple-900 mb-2 text-lg">🧬 Herencia</h3>
              <p className="text-gray-700">Clases base para diferentes tipos de modelos</p>
            </div>
            <div className="bg-green-50 p-5 rounded-lg border-l-4 border-green-500">
              <h3 className="font-bold text-green-900 mb-2 text-lg">🔄 Polimorfismo</h3>
              <p className="text-gray-700">Interfaces comunes para distintos algoritmos</p>
            </div>
            <div className="bg-orange-50 p-5 rounded-lg border-l-4 border-orange-500">
              <h3 className="font-bold text-orange-900 mb-2 text-lg">🎯 Abstracción</h3>
              <p className="text-gray-700">Separación de lógica técnica y de negocio</p>
            </div>
          </div>
        </div>

        {/* Sección 2: Estructura Cookie Cutter */}
        <div className="mb-10 bg-gray-50 p-6 rounded-xl">
          <div className="flex items-center gap-3 mb-4">
            <Package className="text-indigo-600" size={36} />
            <h2 className="text-3xl font-bold text-indigo-900">2. Estructura del Proyecto (Cookie Cutter)</h2>
          </div>
          
          <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
            <pre>{projectStructure}</pre>
          </div>
          <p className="text-gray-700 mt-3 text-center font-semibold">✅ Organización estándar = Colaboración efectiva</p>
        </div>

        {/* Sección 3: Refactorización */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <RefreshCw className="text-indigo-600" size={36} />
            <h2 className="text-3xl font-bold text-indigo-900">3. Refactorización de Código</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-red-50 p-5 rounded-lg">
              <p className="font-bold text-red-800 mb-3 text-xl">❌ Antes</p>
              <ul className="space-y-2 text-gray-700">
                <li>• Código en notebooks monolíticos</li>
                <li>• Funciones de 200+ líneas</li>
                <li>• Uso excesivo de print()</li>
                <li>• Código duplicado</li>
                <li>• Sin manejo de errores</li>
              </ul>
            </div>
            <div className="bg-green-50 p-5 rounded-lg">
              <p className="font-bold text-green-800 mb-3 text-xl">✅ Después</p>
              <ul className="space-y-2 text-gray-700">
                <li>• Módulos Python reutilizables</li>
                <li>• Funciones menos de 50 líneas</li>
                <li>• Sistema de logging robusto</li>
                <li>• DRY (Don't Repeat Yourself)</li>
                <li>• Try-except estratégicos</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-4 bg-indigo-50 p-4 rounded-lg border-2 border-indigo-300">
            <p className="text-center text-lg font-semibold text-indigo-900">
              🚀 Resultado: +60% mantenibilidad, +40% velocidad de desarrollo
            </p>
          </div>
        </div>

        {/* Sección 4: Versionamiento Integral */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <GitBranch className="text-indigo-600" size={36} />
            <h2 className="text-3xl font-bold text-indigo-900">4. Versionamiento Integral</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-100 p-4 rounded-lg text-center shadow-md hover:shadow-xl transition-shadow">
              <FileCode className="mx-auto text-blue-600 mb-2" size={40} />
              <h3 className="font-bold text-blue-900 mb-2">Código</h3>
              <p className="text-sm text-gray-700">Git/GitHub</p>
              <p className="text-xs text-gray-600 mt-2">Branches, commits semánticos</p>
            </div>
            
            <div className="bg-green-100 p-4 rounded-lg text-center shadow-md hover:shadow-xl transition-shadow">
              <Database className="mx-auto text-green-600 mb-2" size={40} />
              <h3 className="font-bold text-green-900 mb-2">Datos</h3>
              <p className="text-sm text-gray-700">DVC</p>
              <p className="text-xs text-gray-600 mt-2">Tracking de datasets</p>
            </div>
            
            <div className="bg-orange-100 p-4 rounded-lg text-center shadow-md hover:shadow-xl transition-shadow">
              <Layers className="mx-auto text-orange-600 mb-2" size={40} />
              <h3 className="font-bold text-orange-900 mb-2">Modelos</h3>
              <p className="text-sm text-gray-700">MLflow Registry</p>
              <p className="text-xs text-gray-600 mt-2">Versionamiento semántico</p>
            </div>
            
            <div className="bg-purple-100 p-4 rounded-lg text-center shadow-md hover:shadow-xl transition-shadow">
              <BarChart3 className="mx-auto text-purple-600 mb-2" size={40} />
              <h3 className="font-bold text-purple-900 mb-2">Experimentos</h3>
              <p className="text-sm text-gray-700">MLflow/W&B</p>
              <p className="text-xs text-gray-600 mt-2">Métricas y visualización</p>
            </div>
          </div>
          
          <div className="mt-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-5 rounded-lg">
            <p className="text-center text-xl font-bold">
              🎯 Ventaja clave: Reproducir cualquier experimento en cualquier momento
            </p>
          </div>
        </div>

        {/* Sección 5: Reproducibilidad */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="text-indigo-600" size={36} />
            <h2 className="text-3xl font-bold text-indigo-900">5. Reproducibilidad en ML</h2>
          </div>
          
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-green-50 p-5 rounded-lg border-t-4 border-green-500">
              <h3 className="font-bold text-green-900 mb-3 text-xl">Importancia</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>✓ Validación científica</li>
                <li>✓ Debugging eficiente</li>
                <li>✓ Colaboración en equipo</li>
                <li>✓ Cumplimiento regulatorio</li>
                <li>✓ Confianza en producción</li>
              </ul>
            </div>
            
            <div className="bg-red-50 p-5 rounded-lg border-t-4 border-red-500">
              <h3 className="font-bold text-red-900 mb-3 text-xl">Desafíos</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>⚠ Aleatoriedad (seeds)</li>
                <li>⚠ Versiones de librerías</li>
                <li>⚠ Cambios en datos</li>
                <li>⚠ Diferencias de hardware</li>
                <li>⚠ Deriva del modelo</li>
              </ul>
            </div>
            
            <div className="bg-blue-50 p-5 rounded-lg border-t-4 border-blue-500">
              <h3 className="font-bold text-blue-900 mb-3 text-xl">Estrategias</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>🛠 Fijar random seeds</li>
                <li>🛠 Ambientes virtuales</li>
                <li>🛠 Docker containers</li>
                <li>🛠 Requirements.txt</li>
                <li>🛠 Documentación exhaustiva</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sección 6: Roles */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Users className="text-indigo-600" size={36} />
            <h2 className="text-3xl font-bold text-indigo-900">6. Roles en el Equipo ML</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {roles.map((item, idx) => (
              <div key={idx} className={`${item.color} p-4 rounded-lg border-l-4`}>
                <p className="font-bold text-gray-900">{item.role}</p>
                <p className="text-sm text-gray-700 mt-1">{item.task}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Conclusión */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 rounded-xl mb-8">
          <TrendingUp className="mx-auto mb-4" size={48} />
          <h3 className="text-3xl font-bold text-center mb-4">Mensaje Clave</h3>
          <p className="text-xl text-center leading-relaxed">
            Las buenas prácticas no son opcionales: son la diferencia entre un proyecto experimental 
            y un sistema de ML confiable en producción. La reproducibilidad es la base de la confianza.
          </p>
        </div>

        {/* Referencias */}
        <div className="bg-gray-100 p-6 rounded-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">📚 Referencias</h3>
          <ol className="space-y-2 text-sm text-gray-700">
            <li>1. Sculley, D. et al. (2015). "Hidden Technical Debt in Machine Learning Systems". NIPS.</li>
            <li>2. Cookie Cutter Data Science. drivendata.github.io/cookiecutter-data-science/</li>
            <li>3. MLOps Principles. ml-ops.org (2024)</li>
            <li>4. DVC Documentation. dvc.org/doc</li>
            <li>5. MLflow Documentation. mlflow.org/docs/latest/</li>
            <li>6. Ameisen, E. (2020). "Building Machine Learning Powered Applications". O'Reilly Media.</li>
            <li>7. Google. "Rules of Machine Learning". developers.google.com/machine-learning/guides/rules-of-ml</li>
            <li>8. Anthropic. (2025). Claude AI. claude.ai</li>
          </ol>
        </div>

        {/* Créditos */}
        <div className="mt-6 text-center text-gray-600 border-t pt-4">
          <p className="font-semibold">Elaborado por: Sebastian Ezequiel Coronado Rivera - A01212824</p>
          <p className="text-sm">Fecha: 26 de Octubre 2025 | Institución: Tecnológico de Monterrey/MNA/Operaciones de Aprendizaje Automático</p>
          <p className="text-xs mt-2 italic">Infografía desarrollada con asistencia de Claude AI (Anthropic) para estructura y diseño visual</p>
          <p className="text-xs mt-2">
            <span className="font-semibold">Repositorio: </span>
            <a 
              href="https://github.com/sezcoronado/MLOps_BestPractices_Infographics" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-indigo-600 hover:text-indigo-800 underline"
            >
              github.com/sezcoronado/MLOps_BestPractices_Infographics
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;