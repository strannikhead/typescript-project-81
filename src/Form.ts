export type Attributes = Record<string, string | number>;

export type FormField =
  | {
      kind: 'input';
      name: string;
      value: string;
      as: 'input' | 'textarea';
      attributes: Attributes;
      label: {
        text: string;
        attributes: Attributes;
      };
    }
  | {
      kind: 'submit';
      value: string;
    };

export type Form = {
  action: string;
  method: string;
  fields: readonly FormField[];
};
