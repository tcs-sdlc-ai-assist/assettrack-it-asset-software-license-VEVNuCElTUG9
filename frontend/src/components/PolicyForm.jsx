import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { FormField } from './common/FormField';
import { Button } from './common/Button';

const initialFormState = {
  name: '',
  seatLimit: '',
  renewalWindowDays: '',
  exemptions: '',
};

export function PolicyForm({ policy, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (policy) {
      setForm({
        name: policy.name || '',
        seatLimit: policy.seatLimit != null ? String(policy.seatLimit) : '',
        renewalWindowDays:
          policy.renewalWindowDays != null
            ? String(policy.renewalWindowDays)
            : '',
        exemptions: policy.exemptions || '',
      });
    } else {
      setForm(initialFormState);
    }
    setErrors({});
  }, [policy]);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.seatLimit || Number(form.seatLimit) < 1) {
      newErrors.seatLimit = 'Seat limit must be at least 1';
    }
    if (!form.renewalWindowDays || Number(form.renewalWindowDays) < 1) {
      newErrors.renewalWindowDays = 'Renewal window must be at least 1 day';
    }
    if (!form.exemptions.trim()) newErrors.exemptions = 'Exemptions is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: form.name,
      seatLimit: Number(form.seatLimit),
      renewalWindowDays: Number(form.renewalWindowDays),
      exemptions: form.exemptions,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <FormField
        label="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
        required
        placeholder="Enter policy name"
        disabled={loading}
      />

      <FormField
        label="Seat Limit"
        name="seatLimit"
        type="number"
        value={form.seatLimit}
        onChange={handleChange}
        error={errors.seatLimit}
        required
        placeholder="Minimum 1"
        disabled={loading}
      />

      <FormField
        label="Renewal Window (days)"
        name="renewalWindowDays"
        type="number"
        value={form.renewalWindowDays}
        onChange={handleChange}
        error={errors.renewalWindowDays}
        required
        placeholder="Minimum 1"
        disabled={loading}
      />

      <FormField
        label="Exemptions"
        name="exemptions"
        error={errors.exemptions}
        required
      >
        <textarea
          id="exemptions"
          name="exemptions"
          value={form.exemptions}
          onChange={handleChange}
          disabled={loading}
          rows={4}
          aria-required="true"
          aria-invalid={errors.exemptions ? true : undefined}
          aria-describedby={errors.exemptions ? 'exemptions-error' : undefined}
          placeholder="Enter exemptions"
          className={`w-full border rounded-lg px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 transition-colors duration-150 focus:outline-none focus:ring-2 ${
            errors.exemptions
              ? 'border-error focus:ring-error/30 focus:border-error'
              : 'border-neutral-300 focus:ring-primary-500/30 focus:border-primary-500'
          } ${loading ? 'bg-neutral-100 cursor-not-allowed' : 'bg-white'}`}
        />
      </FormField>

      <div className="flex justify-end gap-3 border-t border-neutral-200 pt-4">
        <Button variant="ghost" size="md" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button
          variant="primary"
          size="md"
          type="submit"
          loading={loading}
          disabled={loading}
        >
          {policy ? 'Update Policy' : 'Create Policy'}
        </Button>
      </div>
    </form>
  );
}

PolicyForm.propTypes = {
  policy: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};
