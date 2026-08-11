import { useState, useEffect } from 'react';
import styles from './SnackForm.module.css';

export default function SnackForm({
  addSnack,
  editingSnack,
  cancelEdit,
  updateSnack,
  className,
}) {
  const isEditing = Boolean(editingSnack);

  const [name, setName] = useState('');
  const [rating, setRating] = useState('');
  const [touched, setTouched] = useState({ name: false, rating: false });

  useEffect(() => {
    if (editingSnack) {
      setName(editingSnack.name);
      setRating(editingSnack.rating.toString());
    } else {
      setName('');
      setRating('');
    }
    setTouched({ name: false, rating: false });
  }, [editingSnack]);

  function handleSubmit(e) {
    e.preventDefault();

    const name = name.trim();
    const rating = parseInt(rating, 10);

    if (isEditing && name && rating) {
      updateSnack(editingSnack.id, name, rating);
    } else {
      if (name && rating) {
        addSnack(name, rating);
        setTouched({ name: false, rating: false });
        setName('');
        setRating('');
      } else {
        setTouched({ name: true, rating: true });
      }
    }
  }

  function validateName() {
    if (name.trim()) {
      return true;
    }
    return false;
  }

  function validateRating() {
    if (rating) {
      return true;
    }
    return false;
  }

  function getNameError() {
    if (!name && touched.name) {
      return 'Snack name is required.';
    }
  }

  function getRatingError() {
    if (!rating && touched.rating) {
      return 'Please select a rating.';
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`${styles.form} ${className || ''}`}
    >
      <h3 className={styles['form-title']}>
        {isEditing ? '✏️ Edit Snack' : '➕ Add Snack'}
      </h3>

      <div className={styles['field-container']}>
        <label className={styles['field-label']}>Name:</label>
        <input
          type="text"
          name="name"
          value={name}
          className={styles['field-input']}
          placeholder="Enter snack name"
          onChange={(e) => setName(e.target.value.trim())}
          onFocus={() => setTouched((prev) => ({ ...prev, name: true }))}
        />
        {!validateName() && touched.name ? (
          <div className={styles.error}>{getNameError()}</div>
        ) : (
          ''
        )}
      </div>

      <div className={styles['field-container']}>
        <label className={styles['field-label']}>Rating:</label>
        <input
          type="number"
          name="rating"
          value={rating}
          min="1"
          max="5"
          className={styles['field-input']}
          placeholder="Rate 1-5"
          onChange={(e) => setRating(e.target.value)}
          onFocus={() => setTouched((prev) => ({ ...prev, rating: true }))}
        />
        {!validateRating() && touched.rating ? (
          <div className={styles.error}>{getRatingError()}</div>
        ) : (
          ''
        )}
      </div>

      <div className={styles['button-container']}>
        <button
          type="submit"
          className={`${styles.button} ${styles['submit-button']}`}
        >
          {isEditing ? 'Save' : 'Add'}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={cancelEdit}
            className={`${styles.button} ${styles['cancel-button']}`}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
