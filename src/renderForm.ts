import type {Form, FormField} from './Form.js';
import Tag from './Tag.js';

const renderField = (field: FormField): string => {
    if (field.kind === 'submit') {
        return new Tag('input', {type: 'submit', value: field.value}).toString();
    }

    const label = new Tag('label', {for: field.name, ...field.label.attributes}, field.label.text);
    const input =
        field.as === 'textarea'
            ? new Tag(
                'textarea',
                {cols: 20, rows: 40, name: field.name, ...field.attributes},
                field.value,
            )
            : new Tag('input', {
                name: field.name,
                type: 'text',
                value: field.value,
                ...field.attributes,
            });

    return label.toString() + input.toString();
};

export default function renderForm(form: Form): string {
    const content = form.fields.map(renderField).join('');
    return new Tag('form', {action: form.action, method: form.method}, content).toString();
}
