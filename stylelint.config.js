/**
 * @type {import('stylelint').Config}
 */
export default {
	ignoreFiles: [
		'**/node_modules/**',
		'**/dist/**',
		'**/build/**',
		'**/coverage/**',
		'**/*.log',
		'**/.git/**',
		'**/.idea/**',
		'**/.vscode/**',
		'**/.DS_Store',
	],

	defaultSeverity: 'warning',

	extends: ['stylelint-config-standard-scss'],

	plugins: ['stylelint-scss', 'stylelint-order'],

	rules: {
		/* ============================
      SCSS: camelCase + kebab-case
    =============================== */

		// Разрешаем оба стиля для функций
		'scss/at-function-pattern': '^[a-z][a-zA-Z-]+$',

		// Разрешаем оба стиля для миксинов
		'scss/at-mixin-pattern': '^[a-z][a-zA-Z-]+$',

		// Разрешаем оба стиля для плейсхолдеров
		'scss/percent-placeholder-pattern': '^[a-z][a-zA-Z-]+$',

		// Разрешаем оба стиля для переменных
		'scss/dollar-variable-pattern': '^[a-z][a-zA-Z-]+$',

		// Отключение ошибки переноса строки
		'scss/operator-no-newline-after': null,

		// Отключение ошибки позиции
		'no-invalid-position-declaration': null,

		// Отключение расширения файлов
		'scss/load-partial-extension': null,

		// Разрешаем camelCase функции, которые ты используешь
		'function-name-case': [
			'lower',
			{
				ignoreFunctions: ['toRem', 'toEm', 'gridCards', 'adaptiveValue'],
			},
		],

		/* ============================
      Общие правила
    =============================== */

		'font-family-name-quotes': 'always-unless-keyword',
		'color-hex-length': 'long',

		// Убираем строгие новые нотации (они часто ломают SCSS)
		'color-function-alias-notation': null,
		'color-function-notation': null,
		'alpha-value-notation': null,

		// Разрешаем любые кастомные свойства и классы
		'custom-property-pattern': null,
		'selector-class-pattern': null,

		// Убираем ложные срабатывания
		'no-descending-specificity': null,
		'no-empty-source': [true, { severity: 'warning' }],

		// Разрешаем ключевые слова, которые ты используешь
		'value-keyword-case': [
			'lower',
			{
				ignoreKeywords: [
					'currentColor',
					'toRem',
					'toEm',
					'gridCards',
					'adaptiveValue',
				],
			},
		],

		/* ============================
      Порядок свойств
    =============================== */

		'order/order': ['custom-properties', 'declarations'],

		'order/properties-order': [
			'content',
			'appearance',
			'order',
			'flex',
			'flex-grow',
			'flex-shrink',
			'flex-basis',
			'grid-area',
			'grid-column',
			'grid-column-start',
			'grid-column-end',
			'grid-row',
			'grid-row-start',
			'grid-row-end',
			'align-self',
			'justify-self',

			'position',
			'z-index',
			'inset',
			'top',
			'right',
			'bottom',
			'left',

			'overflow',
			'overflow-x',
			'overflow-y',
			'overscroll-behavior',

			'display',
			'grid',
			'grid-template',
			'grid-template-rows',
			'grid-template-columns',
			'grid-template-areas',
			'grid-auto-columns',
			'grid-auto-rows',
			'grid-auto-flow',
			'flex-direction',
			'flex-wrap',
			'justify-content',
			'align-items',
			'align-content',
			'float',
			'clear',
			'column-count',
			'break-inside',
			'break-before',
			'break-after',
			'gap',
			'row-gap',
			'column-gap',

			'box-sizing',
			'aspect-ratio',
			'width',
			'min-width',
			'max-width',
			'height',
			'min-height',
			'max-height',

			'margin',
			'margin-block',
			'margin-inline',
			'margin-top',
			'margin-bottom',
			'margin-left',
			'margin-right',

			'padding',
			'padding-block',
			'padding-inline',
			'padding-top',
			'padding-bottom',
			'padding-left',
			'padding-right',

			'font',
			'font-family',
			'font-size',
			'font-weight',
			'font-style',
			'font-variant',
			'font-size-adjust',
			'font-stretch',
			'line-height',
			'letter-spacing',
			'white-space',
			'overflow-wrap',
			'hyphens',
			'text-align',
			'text-decoration',
			'text-transform',
			'text-indent',
			'text-overflow',
			'color',

			'background',
			'background-image',
			'background-position',
			'background-position-x',
			'background-position-y',
			'background-size',
			'background-repeat',
			'background-attachment',
			'background-origin',
			'background-clip',
			'background-color',
			'object-fit',

			'border',
			'border-block',
			'border-inline',
			'border-width',
			'border-style',
			'border-color',
			'border-top',
			'border-right',
			'border-bottom',
			'border-left',
			'border-radius',

			'outline',
			'outline-color',
			'outline-style',
			'outline-width',
			'outline-offset',

			'box-shadow',
			'filter',

			'list-style',
			'list-style-position',
			'list-style-type',
			'list-style-image',
			'counter-set',
			'counter-reset',
			'counter-increment',

			'border-collapse',
			'border-spacing',
			'empty-cells',

			'visibility',
			'opacity',
			'cursor',
			'clip',
			'clip-path',
			'transition',
			'transition-behavior',
			'transition-delay',
			'transition-duration',
			'transition-property',
			'transition-timing-function',
			'transform-origin',
			'transform',
			'rotate',
			'scale',
			'translate',
			'animation',
			'animation-name',
			'animation-duration',
			'animation-timing-function',
			'animation-delay',
			'animation-iteration-count',
			'animation-direction',
			'animation-fill-mode',
			'animation-play-state',
			'animation-timeline',
			'animation-range',
			'animation-range-start',
			'animation-range-end',
			'resize',

			'pointer-events',
			'user-select',

			'fill',
			'stroke',
			'stroke-width',
			'stroke-linecap',
			'stroke-dasharray',
			'stroke-dashoffset',
		],
	},

	overrides: [
		{
			files: ['**/*.scss'],
			customSyntax: 'postcss-scss',
		},
	],
};
