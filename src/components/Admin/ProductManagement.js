import React, { useEffect, useState } from 'react';
import { adminService } from '../../services/adminService';
import { toast } from 'react-toastify';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const data = await adminService.getProducts();
      setProducts(data.products || data);
    } catch (err) {
      toast.error('Erreur lors du chargement des produits');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce produit ?')) return;
    try {
      await adminService.deleteProduct(id);
      toast.success('Produit supprimé !');
      fetchProducts();
    } catch (err) {
      toast.error('Erreur lors de la suppression');
    }
  };

  if (loading) return <p>Chargement des produits...</p>;

  return (
    <div className="management-section">
      <div className="admin-action-bar">
        <h2>Gestion des Produits</h2>
        <button className="btn btn-primary">+ Ajouter Produit</button>
      </div>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Nom</th>
            <th>Catégorie</th>
            <th>Prix</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td><img src={p.imageUrl || 'https://via.placeholder.com/50'} alt={p.name} width="50" height="50" style={{objectFit: 'cover', borderRadius: '4px'}}/></td>
              <td>{p.name}</td>
              <td>{p.category?.name || p.categoryId}</td>
              <td>{p.price} €</td>
              <td>
                <span className={`status-badge ${p.stock > 0 ? 'success' : 'error'}`}>
                  {p.stock}
                </span>
              </td>
              <td>
                <button className="btn btn-sm">Éditer</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductManagement;