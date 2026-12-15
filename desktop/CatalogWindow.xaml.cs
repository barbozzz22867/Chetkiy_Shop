using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;
using System.Windows.Media.Imaging;

namespace ChetkiyShop.Desktop
{
    public class ShopProduct
    {
        public string Id { get; set; } = "";
        public string Name { get; set; } = "";
        public string Description { get; set; } = "";
        public string Category { get; set; } = "";
        public string ImageFile { get; set; } = "";
        public decimal Price { get; set; }
    }

    public class CartLine
    {
        public ShopProduct Product { get; set; } = new();
        public int Quantity { get; set; } = 1;
    }

    public partial class CatalogWindow : UserControl
    {
        private readonly List<ShopProduct> products = new();
        private readonly Dictionary<string, CartLine> cart = new();

        private TextBox searchBox = new();
        private ComboBox categoryBox = new();
        private WrapPanel productsPanel = new();

        public CatalogWindow()
        {
            InitializeComponent();
            LoadProducts();
            UpdateCartCount();
            ShowHome();
        }

        private void LoadProducts()
        {
            products.AddRange(new[]
            {
                new ShopProduct { Id = "01", Name = "Футболка Chetkiy", Description = "Стильная футболка с логотипом", Category = "Одежда", Price = 2499, ImageFile = "tshirt.jpg" },
                new ShopProduct { Id = "02", Name = "Худи Chetkiy", Description = "Тёплое худи премиум качества", Category = "Одежда", Price = 4999, ImageFile = "hoodie.jpg" },
                new ShopProduct { Id = "03", Name = "Кепка Chetkiy", Description = "Бейсболка с вышивкой", Category = "Аксессуары", Price = 1999, ImageFile = "cap.jpg" },
                new ShopProduct { Id = "04", Name = "Штаны Chetkiy", Description = "Джоггеры из хлопка", Category = "Одежда", Price = 3499, ImageFile = "pants.jpg" },
                new ShopProduct { Id = "05", Name = "Кроссовки Chetkiy", Description = "Удобные кроссовки для города", Category = "Обувь", Price = 6999, ImageFile = "sneakers.jpg" },
                new ShopProduct { Id = "06", Name = "Рюкзак Chetkiy", Description = "Вместительный городской рюкзак", Category = "Аксессуары", Price = 3999, ImageFile = "backpack.jpg" }
            });
        }

        private void ShowHome()
        {
            var panel = new StackPanel { Margin = new Thickness(32) };
            panel.Children.Add(new TextBlock
            {
                Text = "CHETKIY SHOP / COLLECTION",
                FontSize = 12, FontWeight = FontWeights.Bold,
                Foreground = Brushes.Gray, Margin = new Thickness(0, 15, 0, 10)
            });
            panel.Children.Add(new TextBlock
            {
                Text = "БУДЬ СТИЛЬНЫМ.",
                FontSize = 42, FontWeight = FontWeights.ExtraBold,
                Margin = new Thickness(0, 8, 0, 12)
            });
            panel.Children.Add(new TextBlock
            {
                Text = "Одежда, которая выделяет тебя.",
                FontSize = 22, Foreground = Brushes.Gray,
                Margin = new Thickness(0, 0, 0, 25)
            });

            var hero = new Border
            {
                Height = 300,
                Background = new SolidColorBrush(Color.FromRgb(20, 20, 20)),
                CornerRadius = new CornerRadius(8),
                Child = new TextBlock
                {
                    Text = "CHETKIY\nSHOP",
                    Foreground = Brushes.White,
                    FontSize = 64,
                    FontWeight = FontWeights.ExtraBold,
                    TextAlignment = TextAlignment.Center,
                    HorizontalAlignment = HorizontalAlignment.Center,
                    VerticalAlignment = VerticalAlignment.Center
                }
            };
            panel.Children.Add(hero);

            var catalogButton = MakeButton("ПЕРЕЙТИ В КАТАЛОГ");
            catalogButton.Width = 230;
            catalogButton.Margin = new Thickness(0, 22, 0, 0);
            catalogButton.Click += Catalog_Click;
            panel.Children.Add(catalogButton);

            PageHost.Content = new ScrollViewer
            {
                Content = panel,
                VerticalScrollBarVisibility = ScrollBarVisibility.Auto
            };
        }

        private void ShowCatalog()
        {
            var root = new StackPanel { Margin = new Thickness(24) };
            root.Children.Add(new TextBlock
            {
                Text = "КАТАЛОГ ТОВАРОВ",
                FontSize = 31,
                FontWeight = FontWeights.ExtraBold,
                Margin = new Thickness(0, 0, 0, 18)
            });

            var filterGrid = new Grid();
            filterGrid.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });
            filterGrid.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(220) });

            searchBox = new TextBox
            {
                Height = 40, FontSize = 14, Padding = new Thickness(10),
                VerticalContentAlignment = VerticalAlignment.Center,
                Margin = new Thickness(0, 0, 12, 14)
            };
            searchBox.TextChanged += (s, e) => ApplyFilters();

            categoryBox = new ComboBox
            {
                Height = 40, FontSize = 14,
                VerticalContentAlignment = VerticalAlignment.Center,
                Margin = new Thickness(0, 0, 0, 14)
            };
            categoryBox.Items.Add("Все категории");
            categoryBox.Items.Add("Одежда");
            categoryBox.Items.Add("Аксессуары");
            categoryBox.Items.Add("Обувь");
            categoryBox.SelectedIndex = 0;
            categoryBox.SelectionChanged += (s, e) => ApplyFilters();

            Grid.SetColumn(categoryBox, 1);
            filterGrid.Children.Add(searchBox);
            filterGrid.Children.Add(categoryBox);
            root.Children.Add(filterGrid);

            root.Children.Add(new TextBlock
            {
                Text = "НАША КОЛЛЕКЦИЯ",
                FontSize = 12, Foreground = Brushes.Gray,
                Margin = new Thickness(0, 0, 0, 10)
            });

            productsPanel = new WrapPanel();
            root.Children.Add(productsPanel);

            PageHost.Content = new ScrollViewer
            {
                Content = root,
                VerticalScrollBarVisibility = ScrollBarVisibility.Auto
            };
            ApplyFilters();
        }

        private void ApplyFilters()
        {
            if (productsPanel == null || searchBox == null || categoryBox == null)
                return;

            string search = searchBox.Text.Trim();
            string category = categoryBox.SelectedItem?.ToString() ?? "Все категории";

            var filtered = products.Where(p =>
                (p.Name.Contains(search, StringComparison.OrdinalIgnoreCase) ||
                 p.Description.Contains(search, StringComparison.OrdinalIgnoreCase)) &&
                (category == "Все категории" || p.Category == category)).ToList();

            productsPanel.Children.Clear();
            foreach (var product in filtered)
                productsPanel.Children.Add(CreateProductCard(product));
        }

        private Border CreateProductCard(ShopProduct product)
        {
            var card = new Border
            {
                Width = 260,
                Margin = new Thickness(6),
                Padding = new Thickness(12),
                Background = Brushes.White,
                BorderBrush = new SolidColorBrush(Color.FromRgb(230, 230, 230)),
                BorderThickness = new Thickness(1),
                CornerRadius = new CornerRadius(6)
            };

            var content = new StackPanel();
            var image = new Image
            {
                Height = 175,
                Stretch = Stretch.Uniform,
                Margin = new Thickness(0, 0, 0, 10)
            };

            string imagePath = Path.Combine(
                AppDomain.CurrentDomain.BaseDirectory,
                "Resources", "Products", product.ImageFile);

            if (File.Exists(imagePath))
            {
                image.Source = new BitmapImage(new Uri(imagePath, UriKind.Absolute));
            }
            else
            {
                image.Source = null;
                image.ToolTip = "Файл изображения не найден: " + product.ImageFile;
            }

            content.Children.Add(image);
            content.Children.Add(new TextBlock
            {
                Text = product.Name, FontSize = 17,
                FontWeight = FontWeights.Bold, Margin = new Thickness(0, 4, 0, 6)
            });
            content.Children.Add(new TextBlock
            {
                Text = product.Description, FontSize = 13,
                Foreground = Brushes.Gray, TextWrapping = TextWrapping.Wrap,
                MinHeight = 36
            });
            content.Children.Add(new TextBlock
            {
                Text = $"{product.Price:N0} ₽", FontSize = 19,
                FontWeight = FontWeights.Bold, Margin = new Thickness(0, 9, 0, 11)
            });

            var addButton = MakeButton("В КОРЗИНУ");
            addButton.Click += (s, e) => AddToCart(product);
            content.Children.Add(addButton);

            card.Child = content;
            return card;
        }

        private void AddToCart(ShopProduct product)
        {
            if (cart.TryGetValue(product.Id, out var line))
                line.Quantity++;
            else
                cart[product.Id] = new CartLine { Product = product, Quantity = 1 };

            UpdateCartCount();
        }

        private void ShowCart()
        {
            var root = new StackPanel { Margin = new Thickness(28) };
            root.Children.Add(new TextBlock
            {
                Text = "МОЯ КОРЗИНА", FontSize = 32,
                FontWeight = FontWeights.ExtraBold,
                Margin = new Thickness(0, 0, 0, 20)
            });

            if (cart.Count == 0)
            {
                root.Children.Add(new TextBlock
                {
                    Text = "Корзина пока пуста.",
                    FontSize = 19, Foreground = Brushes.Gray
                });
            }
            else
            {
                foreach (var line in cart.Values.ToList())
                    root.Children.Add(CreateCartItem(line));

                decimal total = cart.Values.Sum(x => x.Product.Price * x.Quantity);
                root.Children.Add(new TextBlock
                {
                    Text = $"ИТОГО: {total:N0} ₽",
                    FontSize = 25, FontWeight = FontWeights.Bold,
                    Margin = new Thickness(0, 20, 0, 15)
                });

                var clearButton = MakeButton("ОЧИСТИТЬ КОРЗИНУ");
                clearButton.Margin = new Thickness(0, 0, 0, 10);
                clearButton.Click += (s, e) =>
                {
                    cart.Clear();
                    UpdateCartCount();
                    ShowCart();
                };
                root.Children.Add(clearButton);

                var orderButton = MakeButton("ОФОРМИТЬ ЗАКАЗ");
                orderButton.Click += (s, e) =>
                    MessageBox.Show("Оформление заказа подключим на следующем этапе.",
                        "Chetkiy Shop", MessageBoxButton.OK, MessageBoxImage.Information);
                root.Children.Add(orderButton);
            }

            PageHost.Content = new ScrollViewer
            {
                Content = root,
                VerticalScrollBarVisibility = ScrollBarVisibility.Auto
            };
        }

        private Border CreateCartItem(CartLine line)
        {
            var row = new Grid { Margin = new Thickness(0, 5, 0, 10) };
            row.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(2, GridUnitType.Star) });
            row.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            row.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });

            var details = new StackPanel { Margin = new Thickness(8) };
            details.Children.Add(new TextBlock
            {
                Text = line.Product.Name, FontSize = 17, FontWeight = FontWeights.Bold
            });
            details.Children.Add(new TextBlock
            {
                Text = $"{line.Product.Price:N0} ₽ за шт.",
                Foreground = Brushes.Gray, Margin = new Thickness(0, 4, 0, 0)
            });

            var quantityPanel = new StackPanel
            {
                Orientation = Orientation.Horizontal,
                VerticalAlignment = VerticalAlignment.Center
            };

            var minus = MakeButton("−");
            minus.Width = 35;
            minus.Margin = new Thickness(3);
            minus.Click += (s, e) =>
            {
                line.Quantity--;
                if (line.Quantity <= 0) cart.Remove(line.Product.Id);
                UpdateCartCount();
                ShowCart();
            };

            var count = new TextBlock
            {
                Text = line.Quantity.ToString(), FontSize = 17,
                VerticalAlignment = VerticalAlignment.Center,
                Margin = new Thickness(8)
            };

            var plus = MakeButton("+");
            plus.Width = 35;
            plus.Margin = new Thickness(3);
            plus.Click += (s, e) =>
            {
                line.Quantity++;
                UpdateCartCount();
                ShowCart();
            };

            quantityPanel.Children.Add(minus);
            quantityPanel.Children.Add(count);
            quantityPanel.Children.Add(plus);

            var remove = MakeButton("Удалить");
            remove.Margin = new Thickness(12, 5, 5, 5);
            remove.VerticalAlignment = VerticalAlignment.Center;
            remove.Click += (s, e) =>
            {
                cart.Remove(line.Product.Id);
                UpdateCartCount();
                ShowCart();
            };

            Grid.SetColumn(quantityPanel, 1);
            Grid.SetColumn(remove, 2);
            row.Children.Add(details);
            row.Children.Add(quantityPanel);
            row.Children.Add(remove);

            return new Border
            {
                Child = row, Background = Brushes.White,
                BorderBrush = new SolidColorBrush(Color.FromRgb(230, 230, 230)),
                BorderThickness = new Thickness(1),
                CornerRadius = new CornerRadius(5),
                Padding = new Thickness(5)
            };
        }

        private void UpdateCartCount()
        {
            int count = cart.Values.Sum(x => x.Quantity);
            CartCount.Text = count.ToString();
            SidebarCartCount.Text = count.ToString();
        }

        private Button MakeButton(string text)
        {
            return new Button
            {
                Content = text,
                Background = Brushes.Black,
                Foreground = Brushes.White,
                FontWeight = FontWeights.SemiBold,
                Padding = new Thickness(15, 10, 15, 10),
                BorderThickness = new Thickness(0),
                Cursor = System.Windows.Input.Cursors.Hand
            };
        }

        private void Home_Click(object sender, RoutedEventArgs e) => ShowHome();
        private void Catalog_Click(object sender, RoutedEventArgs e) => ShowCatalog();
        private void Cart_Click(object sender, RoutedEventArgs e) => ShowCart();
    }
}
