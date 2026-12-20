import FormBuilder from './FormBuilder.js';
import renderForm from './renderForm.js';

type FormOptions = {
    url?: string;
    method?: string;
};

export default class HexletCode {
    static formFor<T extends object>(
        template: T,
        {url = '#', method = 'post'}: FormOptions,
        callback: (form: FormBuilder<T>) => void,
    ): string {
        const form = new FormBuilder(template);
        callback(form);

        return renderForm({action: url, method, fields: form.fields});
    }
}
