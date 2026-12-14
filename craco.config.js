const CracoAlias = require('craco-alias')

module.exports = {
	jest: {
		configure: {
			// CRA's Jest resolver predates React Router 7's package exports.
			moduleNameMapper: {
				'^react-router-dom$': '<rootDir>/node_modules/react-router-dom/dist/index.js',
				'^react-router/dom$': '<rootDir>/node_modules/react-router/dist/development/dom-export.js',
			},
		},
	},
	plugins: [
		{
			plugin: CracoAlias,
			options: {
				source: 'options',
				baseUrl: './',
				aliases: {
					'@assets': './src/assets',
					'@components': './src/components',
					'@layout': './src/layout',
					'@nav': './src/nav',
					'@pages': './src/pages',
					'@styles': './src/styles',
					'@data': './src/data',
				},
			},
		},
	],
}
