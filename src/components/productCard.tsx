'use client'
import React, { useState } from "react";
import { ProductProps } from "@/types/type";
import "primeicons/primeicons.css";
import Image from "next/image";

interface ProductCardProps {
  product: ProductProps;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { 
    title, 
    imageUrl, 
    description, 
    price, 
    oldPrice, 
    currency, 
    isNewArrival, 
    isBestSeller 
  } = product;
  
  const [showModal, setShowModal] = useState(false);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(product.likes || 0);
  const [rating] = useState(product.rating || 0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLiked) {
      setLikesCount(likesCount - 1);
    } else {
      setLikesCount(likesCount + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowPurchaseModal(true);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowPurchaseModal(true);
  };

  const handlePurchase = () => {
    // Logique de traitement de l'achat
    console.log(`Achat effectué: ${title}, Quantité: ${quantity}, Taille: ${selectedSize}, Couleur: ${selectedColor}`);
    setShowPurchaseModal(false);
  };

  const renderRatingStars = () => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<i key={i} className="pi pi-star-fill text-yellow-500 text-sm"></i>);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<i key={i} className="pi pi-star-half text-yellow-500 text-sm"></i>);
      } else {
        stars.push(<i key={i} className="pi pi-star text-yellow-500 text-sm"></i>);
      }
    }

    return stars;
  };

  const handleQuantityChange = (type: "increment" | "decrement") => {
  if (type === "increment") {
    setQuantity((prev) => prev + 1);
  } else {
    setQuantity((prev) => Math.max(1, prev - 1));
  }
};

  
  const availableColors = ["Noir", "Blanc", "Bleu", "Rouge", "Vert"];

  return (
    <>
      <div className=" rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-4 flex flex-col bg-card/40 text-text h-full border border-text/20">
        <div className="relative group cursor-pointer" onClick={() => setShowModal(true)}>
          <Image 
            width={400}
            height={400}
            src={imageUrl} 
            alt={title} 
            className="w-full h-80 object-cover rounded-lg group-hover:opacity-90 transition-opacity"
          />
          
          {isNewArrival && (
            <span className="absolute top-2 left-2 bg-primary text-white px-2 py-1 text-xs rounded-md font-accent">
              New
            </span>
          )}
          {isBestSeller && (
            <span className="absolute top-2 right-2 bg-secondary text-text px-2 py-1 text-xs rounded-md font-accent">
              Best Seller
            </span>
          )}
          
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-lg">
            <span className="bg-white text-text px-3 py-2 rounded-md text-sm font-semibold font-body">
              View
            </span>
          </div>
        </div>

        <h3 className="text-lg font-bold mt-3 font-display line-clamp-1">{title}</h3>
        
        <div className="flex items-center mt-1">
          <div className="flex mr-2">
            {renderRatingStars()}
          </div>
          <span className="text-sm text-gray-500">({product.rating || 0})</span>
        </div>
        
        <p className="text-sm text-gray-600 mt-1 font-body line-clamp-2">
          {description}
        </p>

        <div className="mt-auto pt-3">
          <p className="text-primary font-semibold mt-2 font-accent">
            {new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(price)}
            {oldPrice && oldPrice > price && (
              <span className="line-through text-gray-400 ml-2 text-sm">
                {new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(oldPrice)}
              </span>
            )}
          </p>
          
          <div className="flex justify-between items-center mt-3 gap-2">
            <button 
              className="bg-primary text-white py-2 px-3 rounded-md hover:bg-opacity-90 transition-colors font-body flex-1 text-sm"
              onClick={handleBuyNow}
            >
              Acheter
            </button>
            
            <button 
              className="bg-gray-200 text-text py-2 px-3 rounded-md hover:bg-gray-300 transition-colors font-body flex-1 text-sm"
              onClick={handleAddToCart}
            >
              <i className="pi pi-shopping-cart mr-1"></i>
              Panier
            </button>
            
            <button 
              className={`p-2 rounded-full ${isLiked ? ' text-red-500' : ' text-gray-500'}  transition-colors`}
              onClick={handleLike}
              aria-label={isLiked ? "Unlike product" : "Like product"}
            >
              <i className={`pi ${isLiked ? 'pi-heart-fill' : 'pi-heart'}`}></i>
              <span className="sr-only">{likesCount}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Modal de visualisation du produit */}
      {showModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setShowModal(false)}
        >
          <div 
            className="bg-background rounded-lg max-w-4xl max-h-full overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 flex justify-between items-center border-b">
              <h3 className="text-lg font-display">{title}</h3>
              <button 
                onClick={() => setShowModal(false)}
                className="text-text hover:text-primary text-2xl"
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>
            <div className="p-4">
              <Image 
                width={800}
                height={800} 
                src={imageUrl} 
                alt={title} 
                className="max-w-full max-h-[70vh] object-contain mx-auto rounded-lg"
              />
            </div>
            <div className="p-4 border-t">
              <div className="flex items-center mb-4">
                <div className="flex mr-2">
                  {renderRatingStars()}
                </div>
                <span className="text-sm text-gray-500">({product.rating || 0} avis)</span>
              </div>
              
              <p className="text-primary font-semibold text-xl font-accent mb-4">
                {new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(price)}
                {oldPrice && oldPrice > price && (
                  <span className="line-through text-gray-400 ml-2 text-base">
                    {new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(oldPrice)}
                  </span>
                )}
              </p>
              
              <p className="text-text font-body mb-6">{description}</p>
              
              <div className="flex gap-3 mb-6">
                <button 
                  className="bg-primary text-white py-3 px-6 rounded-md hover:bg-opacity-90 transition-colors font-body flex-1 flex items-center justify-center"
                  onClick={() => {
                    setShowModal(false);
                    setShowPurchaseModal(true);
                  }}
                >
                  <i className="pi pi-check-circle mr-2"></i>
                  Acheter maintenant
                </button>
                <button 
                  className="bg-secondary text-text py-3 px-6 rounded-md hover:bg-opacity-90 transition-colors font-body flex-1 flex items-center justify-center"
                  onClick={() => {
                    setShowModal(false);
                    setShowPurchaseModal(true);
                  }}
                >
                  <i className="pi pi-shopping-cart mr-2"></i>
                  Ajouter au panier
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <button 
                  className={`flex items-center ${isLiked ? 'text-red-500' : 'text-gray-500'} hover:text-red-500 transition-colors`}
                  onClick={handleLike}
                >
                  <i className={`pi ${isLiked ? 'pi-heart-fill' : 'pi-heart'} text-lg mr-1`}></i>
                  <span>{likesCount} j&rsquo;aime</span>
                </button>
                
                <div className="flex items-center text-sm text-gray-500">
                  <i className="pi pi-share-alt mr-1"></i>
                  Partager
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal d'achat */}
      {showPurchaseModal && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setShowPurchaseModal(false)}
        >
          <div 
            className="bg-background rounded-lg max-w-2xl w-full max-h-full overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 flex justify-between items-center border-b">
              <h3 className="text-xl font-display">Finaliser votre achat</h3>
              <button 
                onClick={() => setShowPurchaseModal(false)}
                className="text-text hover:text-primary text-2xl"
                aria-label="Close modal"
              >
                &times;
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-6 mb-6">
                <div className="md:w-1/3">
                  <Image 
                    width={300}
                    height={300}
                    src={imageUrl} 
                    alt={title} 
                    className="w-full h-auto object-cover rounded-lg"
                  />
                </div>
                
                <div className="md:w-2/3">
                  <h4 className="text-lg font-bold font-display">{title}</h4>
                  <p className="text-primary font-semibold text-xl my-2">
                    {new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(price)}
                  </p>
                  
                  
                  
                  {/* Sélecteur de couleur */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-text mb-2">Couleur</label>
                    <div className="flex flex-wrap gap-2">
                      {availableColors.map((color) => (
                        <button
                          key={color}
                          className={`px-4 py-2 border rounded-md text-sm ${
                            selectedColor === color 
                              ? 'bg-primary text-white border-primary' 
                              : 'border-gray-300 hover:border-primary'
                          }`}
                          onClick={() => setSelectedColor(color)}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Sélecteur de quantité */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-text mb-2">Quantité</label>
                    <div className="flex items-center border rounded-md w-fit">
  <button 
    className="px-3 py-2 text-lg hover:bg-gray-100"
    onClick={() => handleQuantityChange("decrement")}
  >
    -
  </button>

  <input 
    type="number" 
    min="1" 
    value={quantity}
    onChange={(e) => setQuantity(Number(e.target.value))}
    className="w-12 text-center border-x py-2"
  />

  <button 
    className="px-3 py-2 text-lg hover:bg-gray-100"
    onClick={() => handleQuantityChange("increment")}
  >
    +
  </button>
</div>

                  </div>
                </div>
              </div>
              
              {/* Résumé de la commande */}
              <div className="border-t pt-4">
                <h4 className="font-bold mb-3">Résumé de la commande</h4>
                <div className="flex justify-between mb-2">
                  <span>Sous-total</span>
                  <span>{new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(price * quantity)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span>Livraison</span>
                  <span className="text-green-600">Gratuite</span>
                </div>
                <div className="flex justify-between font-bold text-lg mt-3 pt-3 border-t">
                  <span>Total</span>
                  <span>{new Intl.NumberFormat("fr-FR", { style: "currency", currency }).format(price * quantity)}</span>
                </div>
              </div>
              
              {/* Boutons d'action */}
              <div className="flex gap-3 mt-6">
                <button 
                  className="bg-gray-200 text-text py-3 px-6 rounded-md hover:bg-gray-300 transition-colors font-body flex-1"
                  onClick={() => setShowPurchaseModal(false)}
                >
                  Continuer mes achats
                </button>
                <button 
                  className="bg-primary text-white py-3 px-6 rounded-md hover:bg-opacity-90 transition-colors font-body flex-1 flex items-center justify-center"
                  onClick={handlePurchase}
                  disabled={!selectedSize || !selectedColor}
                >
                  <i className="pi pi-check-circle mr-2"></i>
                  Procéder au paiement
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}