import type {Attributes, FormField} from './Form.js';

type InputOptions = Record<string, string | number | Attributes> & {
    as?: 'input' | 'textarea';
    label?: string;
    labelHtml?: Attributes;
};

export default class FormBuilder<T extends object> {
    private readonly elements: FormField[] = [];

    constructor(readonly template: T) {
    }

    get fields(): readonly FormField[] {
        return this.elements;
    }

    input(
        name: string,
        {
            as = 'input',
            label = name.charAt(0).toUpperCase() + name.slice(1),
            labelHtml = {},
            ...attributes
        }: InputOptions = {},
    ): void {
        if (!Object.hasOwn(this.template, name)) {
            throw new Error(`Field '${name}' does not exist in the template.`);
        }

        this.elements.push({
            kind: 'input',
            name,
            value: String(this.template[name as keyof T]),
            as,
            attributes: Object.fromEntries(
                Object.entries(attributes).map(([attribute, value]) => [attribute, String(value)]),
            ),
            label: {text: label, attributes: {...labelHtml}},
        });
    }

    submit(value = 'Save'): void {
        this.elements.push({kind: 'submit', value});
    }
}
