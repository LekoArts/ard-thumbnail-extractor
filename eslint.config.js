import antfu from '@antfu/eslint-config'

export default antfu({
	formatters: true,
	stylistic: {
		semi: false,
		quotes: 'single',
		indent: 'tab',
	},
})
